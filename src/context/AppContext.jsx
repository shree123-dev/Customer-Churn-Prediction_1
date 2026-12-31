import React, { createContext, useContext, useState, useEffect } from 'react';
import { CUSTOMERS_DATA } from '../data/mockData';

const AppContext = createContext(null);

const DEFAULT_SETTINGS = {
  profile: {
    name: 'Alex Morgan',
    email: 'alex.morgan@churniq.ai',
    role: 'Senior Retention Analyst',
    organization: 'ChurnIQ Analytics',
  },
  notifications: {
    highRiskAlerts: true,
    weeklyDigest: true,
    predictionLogs: false,
    thresholdPercent: 70,
  },
  appearance: {
    accentColor: 'indigo', // 'indigo' | 'blue' | 'purple'
    compactMode: false,
    showSimBanner: true,
  },
};

export function AppProvider({ children }) {
  const [settings, setSettings] = useState(() => {
    try {
      const saved = localStorage.getItem('churniq_settings');
      return saved ? { ...DEFAULT_SETTINGS, ...JSON.parse(saved) } : DEFAULT_SETTINGS;
    } catch {
      return DEFAULT_SETTINGS;
    }
  });

  const [predictionHistory, setPredictionHistory] = useState(() => {
    try {
      const saved = localStorage.getItem('churniq_predictions');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [customers] = useState(CUSTOMERS_DATA);

  useEffect(() => {
    try {
      localStorage.setItem('churniq_settings', JSON.stringify(settings));
    } catch {
      // ignore storage errors
    }
  }, [settings]);

  useEffect(() => {
    try {
      localStorage.setItem('churniq_predictions', JSON.stringify(predictionHistory));
    } catch {
      // ignore storage errors
    }
  }, [predictionHistory]);

  const addPredictionRecord = (input, result) => {
    const entry = {
      id: `SIM-${Date.now().toString().slice(-6)}`,
      timestamp: new Date().toISOString(),
      input,
      result,
    };
    setPredictionHistory((prev) => [entry, ...prev].slice(0, 20));
  };

  const clearPredictionHistory = () => {
    setPredictionHistory([]);
  };

  const updateSettings = (section, data) => {
    setSettings((prev) => ({
      ...prev,
      [section]: {
        ...prev[section],
        ...data,
      },
    }));
  };

  const resetSettings = () => {
    setSettings(DEFAULT_SETTINGS);
  };

  return (
    <AppContext.Provider
      value={{
        settings,
        updateSettings,
        resetSettings,
        customers,
        predictionHistory,
        addPredictionRecord,
        clearPredictionHistory,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
}
