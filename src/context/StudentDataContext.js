import React, { createContext, useContext, useState, useCallback } from 'react';
import { getSessionKey } from '../services/api';

const API_BASE = 'https://ascento-abacus.vercel.app/api';

const StudentDataContext = createContext(null);

export function StudentDataProvider({ children }) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchStudentData = useCallback(async (studentId) => {
    setLoading(true);
    setError(null);
    try {
      const sessionKey = await getSessionKey();
      const qs = studentId ? `?studentId=${studentId}` : '';
      const res = await fetch(`${API_BASE}/student${qs}`, {
        headers: {
          'Content-Type': 'application/json',
          ...(sessionKey ? { 'x-session-key': sessionKey } : {}),
        },
      });

      if (!res.ok) {
        throw new Error(`Failed to load student data (${res.status})`);
      }

      const json = await res.json();
      setData(json);
      return json;
    } catch (err) {
      setError(err.message);
      return null;
    } finally {
      setLoading(false);
    }
  }, []);

  const refresh = useCallback(async (studentId) => {
    return fetchStudentData(studentId);
  }, [fetchStudentData]);

  return (
    <StudentDataContext.Provider value={{ data, loading, error, fetchStudentData, refresh }}>
      {children}
    </StudentDataContext.Provider>
  );
}

export function useStudentData() {
  const ctx = useContext(StudentDataContext);
  if (!ctx) throw new Error('useStudentData must be used within StudentDataProvider');
  return ctx;
}
