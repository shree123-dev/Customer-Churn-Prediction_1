import React, { useState } from 'react';
import {
  User,
  Bell,
  Palette,
  Info,
  Save,
  RotateCcw,
  CheckCircle2,
} from 'lucide-react';
import { Card } from '../components/ui/Card';
import { useApp } from '../context/AppContext';

export function Settings() {
  const { settings, updateSettings, resetSettings } = useApp();
  const [profile, setProfile] = useState(settings.profile);
  const [savedBanner, setSavedBanner] = useState(false);

  const handleProfileSave = (e) => {
    e.preventDefault();
    updateSettings('profile', profile);
    setSavedBanner(true);
    setTimeout(() => setSavedBanner(false), 2500);
  };

  return (
    <div className="space-y-6 max-w-4xl">
      {savedBanner && (
        <div className="flex items-center gap-2 p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-sm font-medium animate-fade-in">
          <CheckCircle2 className="w-4 h-4 text-emerald-600" />
          Preferences saved to localStorage.
        </div>
      )}

      {/* User Profile */}
      <Card
        title="User Profile"
        subtitle="Personalize your analyst profile displayed in the workspace"
        action={<User className="w-4 h-4 text-indigo-500" />}
      >
        <form onSubmit={handleProfileSave} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <InputField
              label="Full Name"
              value={profile.name}
              onChange={(v) => setProfile({ ...profile, name: v })}
            />
            <InputField
              label="Email Address"
              type="email"
              value={profile.email}
              onChange={(v) => setProfile({ ...profile, email: v })}
            />
            <InputField
              label="Role / Title"
              value={profile.role}
              onChange={(v) => setProfile({ ...profile, role: v })}
            />
            <InputField
              label="Organization"
              value={profile.organization}
              onChange={(v) => setProfile({ ...profile, organization: v })}
            />
          </div>

          <div className="flex items-center gap-3 pt-1">
            <button
              type="submit"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold text-white bg-indigo-600 hover:bg-indigo-700 transition-colors cursor-pointer"
            >
              <Save className="w-4 h-4" />
              Save Profile
            </button>
          </div>
        </form>
      </Card>

      {/* Notifications */}
      <Card
        title="Notifications & Risk Alerts"
        subtitle="Configure simulated alert thresholds and digest preferences"
        action={<Bell className="w-4 h-4 text-indigo-500" />}
      >
        <div className="space-y-4">
          <ToggleRow
            label="High-Risk Customer Alerts"
            description="Show alert badge when customers exceed your churn risk threshold"
            checked={settings.notifications.highRiskAlerts}
            onChange={(val) => updateSettings('notifications', { highRiskAlerts: val })}
          />
          <ToggleRow
            label="Weekly Retention Digest"
            description="Simulate weekly summary reports of churn & retention KPIs"
            checked={settings.notifications.weeklyDigest}
            onChange={(val) => updateSettings('notifications', { weeklyDigest: val })}
          />
          <ToggleRow
            label="Log Prediction Simulations"
            description="Automatically record simulated predictions in localStorage"
            checked={settings.notifications.predictionLogs}
            onChange={(val) => updateSettings('notifications', { predictionLogs: val })}
          />

          <div className="pt-2 border-t border-slate-100">
            <div className="flex items-center justify-between text-sm mb-2">
              <span className="font-medium text-slate-700">High-Risk Alert Threshold</span>
              <span className="font-semibold text-indigo-600">
                {settings.notifications.thresholdPercent}%
              </span>
            </div>
            <input
              type="range"
              min={50}
              max={90}
              step={5}
              value={settings.notifications.thresholdPercent}
              onChange={(e) =>
                updateSettings('notifications', {
                  thresholdPercent: Number(e.target.value),
                })
              }
              className="w-full accent-indigo-600 cursor-pointer"
            />
          </div>
        </div>
      </Card>

      {/* Appearance */}
      <Card
        title="Appearance Preferences"
        subtitle="Customize dashboard accent and layout density"
        action={<Palette className="w-4 h-4 text-indigo-500" />}
      >
        <div className="space-y-4">
          <div>
            <p className="text-sm font-medium text-slate-700 mb-2">Accent Palette</p>
            <div className="flex flex-wrap gap-3">
              {[
                { id: 'indigo', label: 'Indigo', swatch: 'bg-indigo-600' },
                { id: 'blue', label: 'Royal Blue', swatch: 'bg-blue-600' },
                { id: 'purple', label: 'Violet Purple', swatch: 'bg-purple-600' },
              ].map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => updateSettings('appearance', { accentColor: opt.id })}
                  className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-semibold border transition-all cursor-pointer ${
                    settings.appearance.accentColor === opt.id
                      ? 'border-indigo-500 bg-indigo-50 text-indigo-700'
                      : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
                  }`}
                >
                  <span className={`w-3 h-3 rounded-full ${opt.swatch}`} />
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          <ToggleRow
            label="Compact Table Density"
            description="Reduce vertical padding in customer tables for dense viewing"
            checked={settings.appearance.compactMode}
            onChange={(val) => updateSettings('appearance', { compactMode: val })}
          />
        </div>
      </Card>

      {/* Application Information */}
      <Card
        title="Application Information"
        subtitle="System details & simulation architecture"
        action={<Info className="w-4 h-4 text-indigo-500" />}
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
          <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-100">
            <p className="text-xs text-slate-500">Application</p>
            <p className="font-semibold text-slate-900 mt-0.5">
              ChurnIQ – AI Customer Churn Prediction System
            </p>
          </div>
          <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-100">
            <p className="text-xs text-slate-500">Version &amp; Mode</p>
            <p className="font-semibold text-slate-900 mt-0.5">
              v1.0.0 · Frontend Simulation Only
            </p>
          </div>
          <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-100">
            <p className="text-xs text-slate-500">Tech Stack</p>
            <p className="font-semibold text-slate-900 mt-0.5">
              React 19, Vite, Tailwind CSS, Recharts, Lucide
            </p>
          </div>
          <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-100">
            <p className="text-xs text-slate-500">Data Persistence</p>
            <p className="font-semibold text-slate-900 mt-0.5">
              Browser localStorage (No external backend)
            </p>
          </div>
        </div>

        <div className="mt-4 pt-4 border-t border-slate-100 flex justify-end">
          <button
            type="button"
            onClick={() => {
              resetSettings();
              setProfile(settings.profile);
              setSavedBanner(true);
              setTimeout(() => setSavedBanner(false), 2500);
            }}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold text-slate-600 hover:bg-slate-100 transition-colors cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Reset All Settings
          </button>
        </div>
      </Card>
    </div>
  );
}

function InputField({ label, value, onChange, type = 'text' }) {
  return (
    <label className="block">
      <span className="block text-xs font-medium text-slate-700 mb-1">{label}</span>
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full text-sm bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 focus:outline-none focus:bg-white focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20"
      />
    </label>
  );
}

function ToggleRow({ label, description, checked, onChange }) {
  return (
    <div className="flex items-center justify-between gap-4">
      <div>
        <p className="text-sm font-medium text-slate-800">{label}</p>
        <p className="text-xs text-slate-500">{description}</p>
      </div>
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        onClick={() => onChange(!checked)}
        className={`relative inline-flex h-6 w-11 shrink-0 rounded-full transition-colors cursor-pointer ${
          checked ? 'bg-indigo-600' : 'bg-slate-200'
        }`}
      >
        <span
          className={`inline-block h-5 w-5 transform rounded-full bg-white shadow-xs transition-transform mt-0.5 ${
            checked ? 'translate-x-5.5' : 'translate-x-0.5'
          }`}
        />
      </button>
    </div>
  );
}
