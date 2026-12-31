import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AppProvider } from './context/AppContext';
import { Layout } from './components/layout/Layout';
import { Dashboard } from './pages/Dashboard';
import { CustomerAnalytics } from './pages/CustomerAnalytics';
import { ChurnPrediction } from './pages/ChurnPrediction';
import { CustomerDatabase } from './pages/CustomerDatabase';
import { CustomerDetails } from './pages/CustomerDetails';
import { Reports } from './pages/Reports';
import { Settings } from './pages/Settings';

export default function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        <Routes>
          <Route element={<Layout />}>
            <Route path="/" element={<Dashboard />} />
            <Route path="/analytics" element={<CustomerAnalytics />} />
            <Route path="/predict" element={<ChurnPrediction />} />
            <Route path="/customers" element={<CustomerDatabase />} />
            <Route path="/customers/:id" element={<CustomerDetails />} />
            <Route path="/reports" element={<Reports />} />
            <Route path="/settings" element={<Settings />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </AppProvider>
  );
}
