import React, { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Menu, Search, Bell, Sparkles } from 'lucide-react';
import { useApp } from '../../context/AppContext';

const PAGE_TITLES = {
  '/': { title: 'Executive Dashboard', subtitle: 'Overview of customer retention & churn metrics' },
  '/analytics': { title: 'Customer Analytics', subtitle: 'Deep-dive segmentation, tenure & billing trends' },
  '/predict': { title: 'Churn Prediction Simulator', subtitle: 'Simulate customer churn risk & retention actions' },
  '/customers': { title: 'Customer Database', subtitle: 'Search, filter, and inspect customer risk profiles' },
  '/reports': { title: 'Reports & Exports', subtitle: 'High-risk cohorts, retention stats & CSV downloads' },
  '/settings': { title: 'Settings', subtitle: 'Manage profile, alerts & display preferences' },
};

export function Header({ onMenuClick }) {
  const location = useLocation();
  const navigate = useNavigate();
  const { customers, settings } = useApp();
  const [quickQuery, setQuickQuery] = useState('');
  const [showNotif, setShowNotif] = useState(false);

  const isDetail = location.pathname.startsWith('/customers/');
  const pageInfo = isDetail
    ? { title: 'Customer Profile', subtitle: 'Detailed retention & activity breakdown' }
    : PAGE_TITLES[location.pathname] || PAGE_TITLES['/'];

  const highRiskCount = customers.filter((c) => c.riskLevel === 'High').length;

  const handleQuickSearch = (e) => {
    e.preventDefault();
    if (!quickQuery.trim()) return;
    navigate(`/customers?q=${encodeURIComponent(quickQuery.trim())}`);
    setQuickQuery('');
  };

  return (
    <header className="sticky top-0 z-30 bg-white/85 backdrop-blur-md border-b border-slate-200/80 px-4 sm:px-6 lg:px-8 py-3.5">
      <div className="flex items-center justify-between gap-4">
        <div className="flex items-center gap-3 min-w-0">
          <button
            onClick={onMenuClick}
            className="p-2 rounded-xl text-slate-600 hover:bg-slate-100 lg:hidden"
            aria-label="Open menu"
          >
            <Menu className="w-5 h-5" />
          </button>
          <div className="min-w-0">
            <h1 className="text-lg sm:text-xl font-bold text-slate-900 truncate">
              {pageInfo.title}
            </h1>
            <p className="text-xs text-slate-500 hidden sm:block truncate">
              {pageInfo.subtitle}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2.5 sm:gap-3">
          {/* Quick search */}
          <form onSubmit={handleQuickSearch} className="hidden md:block relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={quickQuery}
              onChange={(e) => setQuickQuery(e.target.value)}
              placeholder="Jump to customer..."
              className="pl-9 pr-3 py-1.5 w-52 lg:w-64 text-sm bg-slate-100/80 border border-slate-200 rounded-xl focus:outline-none focus:bg-white focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 transition-all"
            />
          </form>

          {/* Quick Predict CTA */}
          <button
            onClick={() => navigate('/predict')}
            className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold text-white bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 hover:opacity-95 shadow-sm shadow-indigo-500/20 transition-all cursor-pointer"
          >
            <Sparkles className="w-3.5 h-3.5" />
            Simulate Churn
          </button>

          {/* Notifications */}
          <div className="relative">
            <button
              onClick={() => setShowNotif((prev) => !prev)}
              className="relative p-2 rounded-xl text-slate-600 hover:bg-slate-100 transition-colors cursor-pointer"
              aria-label="Notifications"
            >
              <Bell className="w-5 h-5" />
              {settings.notifications.highRiskAlerts && (
                <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-rose-500 ring-2 ring-white" />
              )}
            </button>

            {showNotif && (
              <div className="absolute right-0 mt-2 w-80 bg-white rounded-2xl shadow-xl border border-slate-200 p-4 z-50 animate-fade-in">
                <div className="flex items-center justify-between pb-2.5 border-b border-slate-100">
                  <span className="text-sm font-semibold text-slate-900">Alerts</span>
                  <span className="text-xs font-medium text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded-full">
                    {highRiskCount} High Risk
                  </span>
                </div>
                <div className="py-2 space-y-2.5 text-xs">
                  <div className="p-2.5 rounded-xl bg-rose-50/70 border border-rose-100">
                    <p className="font-semibold text-rose-900">High Churn Risk Alert</p>
                    <p className="text-rose-700 mt-0.5">
                      {highRiskCount} customers in the active sample exceed the 65% risk threshold.
                    </p>
                  </div>
                  <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-100">
                    <p className="font-semibold text-slate-800">Monthly Trend Updated</p>
                    <p className="text-slate-600 mt-0.5">
                      December churn rate stabilized at 26.5%.
                    </p>
                  </div>
                </div>
                <button
                  onClick={() => {
                    setShowNotif(false);
                    navigate('/reports');
                  }}
                  className="w-full mt-1 py-2 text-xs font-semibold text-indigo-600 hover:bg-indigo-50 rounded-xl transition-colors cursor-pointer"
                >
                  View High-Risk Report →
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
