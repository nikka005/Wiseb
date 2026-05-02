import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { fetchCurrencies, fetchSettings, fetchTransactions } from './api';

const DataCtx = createContext(null);

export function DataProvider({ children }) {
  const [settings, setSettings] = useState(null);
  const [currencies, setCurrencies] = useState([]);
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const refresh = useCallback(async () => {
    try {
      const [s, c, t] = await Promise.all([
        fetchSettings(),
        fetchCurrencies(),
        fetchTransactions(),
      ]);
      setSettings(s);
      setCurrencies(c);
      setTransactions(t);
      setError(null);
    } catch (e) {
      setError(e?.message || 'Failed to load');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { refresh(); }, [refresh]);

  return (
    <DataCtx.Provider value={{ settings, currencies, transactions, loading, error, refresh }}>
      {children}
    </DataCtx.Provider>
  );
}

export const useData = () => {
  const ctx = useContext(DataCtx);
  if (!ctx) throw new Error('useData must be used within DataProvider');
  return ctx;
};
