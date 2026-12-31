import React, { useState } from 'react';
import {
  Sparkles,
  ShieldAlert,
  CheckCircle2,
  Lightbulb,
  RotateCcw,
  Info,
  History,
  Trash2,
} from 'lucide-react';
import { Card } from '../components/ui/Card';
import { RiskBadge } from '../components/ui/RiskBadge';
import { simulateChurnPrediction } from '../utils/churnSimulator';
import { useApp } from '../context/AppContext';

const INITIAL_FORM = {
  gender: 'Female',
  seniorCitizen: 'No',
  partner: 'No',
  dependents: 'No',
  tenure: 6,
  phoneService: 'Yes',
  internetService: 'Fiber Optic',
  onlineSecurity: 'No',
  techSupport: 'No',
  contractType: 'Month-to-Month',
  paymentMethod: 'Electronic Check',
  monthlyCharges: 89.5,
  totalCharges: 537.0,
};

const LOYAL_PRESET = {
  gender: 'Male',
  seniorCitizen: 'No',
  partner: 'Yes',
  dependents: 'Yes',
  tenure: 52,
  phoneService: 'Yes',
  internetService: 'DSL',
  onlineSecurity: 'Yes',
  techSupport: 'Yes',
  contractType: 'Two Year',
  paymentMethod: 'Credit Card (Automatic)',
  monthlyCharges: 58.0,
  totalCharges: 3016.0,
};

export function ChurnPrediction() {
  const { predictionHistory, addPredictionRecord, clearPredictionHistory } = useApp();
  const [form, setForm] = useState(INITIAL_FORM);
  const [result, setResult] = useState(() => simulateChurnPrediction(INITIAL_FORM));

  const handleChange = (field, value) => {
    setForm((prev) => {
      const updated = { ...prev, [field]: value };
      if (field === 'internetService' && value === 'No') {
        updated.onlineSecurity = 'No';
        updated.techSupport = 'No';
      }
      return updated;
    });
  };

  const handlePredict = (e) => {
    e.preventDefault();
    const simResult = simulateChurnPrediction(form);
    setResult(simResult);
    addPredictionRecord(form, simResult);
  };

  const applyPreset = (preset) => {
    setForm(preset);
    setResult(simulateChurnPrediction(preset));
  };

  const progressColor =
    result.riskLevel === 'High'
      ? 'from-rose-500 to-red-600'
      : result.riskLevel === 'Medium'
      ? 'from-amber-400 to-orange-500'
      : 'from-emerald-400 to-teal-500';

  return (
    <div className="space-y-6">
      {/* Simulation Disclaimer */}
      <div className="flex items-start gap-3 p-4 rounded-2xl bg-indigo-50/80 border border-indigo-200/80 text-indigo-950 text-xs sm:text-sm">
        <Info className="w-5 h-5 text-indigo-600 shrink-0 mt-0.5" />
        <div>
          <span className="font-semibold">Frontend Simulation Notice:</span> Predictions are
          computed locally in your browser using a weighted heuristic scoring model for
          demonstration purposes. No backend server or external machine learning model is connected.
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6">
        {/* Input Form */}
        <Card
          title="Customer Attribute Simulator"
          subtitle="Adjust customer demographics, services, and billing parameters"
          className="xl:col-span-7"
          action={
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => applyPreset(INITIAL_FORM)}
                className="px-2.5 py-1.5 text-xs font-medium rounded-lg bg-rose-50 text-rose-700 hover:bg-rose-100 transition-colors cursor-pointer"
              >
                High-Risk Sample
              </button>
              <button
                type="button"
                onClick={() => applyPreset(LOYAL_PRESET)}
                className="px-2.5 py-1.5 text-xs font-medium rounded-lg bg-emerald-50 text-emerald-700 hover:bg-emerald-100 transition-colors cursor-pointer"
              >
                Loyal Sample
              </button>
            </div>
          }
        >
          <form onSubmit={handlePredict} className="space-y-5">
            {/* Demographics */}
            <div>
              <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-3">
                Demographics &amp; Household
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3.5">
                <SelectField
                  label="Gender"
                  value={form.gender}
                  onChange={(v) => handleChange('gender', v)}
                  options={['Female', 'Male']}
                />
                <SelectField
                  label="Senior Citizen"
                  value={form.seniorCitizen}
                  onChange={(v) => handleChange('seniorCitizen', v)}
                  options={['No', 'Yes']}
                />
                <SelectField
                  label="Partner"
                  value={form.partner}
                  onChange={(v) => handleChange('partner', v)}
                  options={['No', 'Yes']}
                />
                <SelectField
                  label="Dependents"
                  value={form.dependents}
                  onChange={(v) => handleChange('dependents', v)}
                  options={['No', 'Yes']}
                />
              </div>
            </div>

            {/* Services */}
            <div>
              <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-3">
                Service Subscriptions
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3.5">
                <SelectField
                  label="Phone Service"
                  value={form.phoneService}
                  onChange={(v) => handleChange('phoneService', v)}
                  options={['Yes', 'No']}
                />
                <SelectField
                  label="Internet Service"
                  value={form.internetService}
                  onChange={(v) => handleChange('internetService', v)}
                  options={['Fiber Optic', 'DSL', 'No']}
                />
                <SelectField
                  label="Online Security"
                  value={form.onlineSecurity}
                  onChange={(v) => handleChange('onlineSecurity', v)}
                  options={['No', 'Yes']}
                  disabled={form.internetService === 'No'}
                />
                <SelectField
                  label="Tech Support"
                  value={form.techSupport}
                  onChange={(v) => handleChange('techSupport', v)}
                  options={['No', 'Yes']}
                  disabled={form.internetService === 'No'}
                />
              </div>
            </div>

            {/* Contract & Billing */}
            <div>
              <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-3">
                Contract &amp; Billing
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <SelectField
                  label="Contract Type"
                  value={form.contractType}
                  onChange={(v) => handleChange('contractType', v)}
                  options={['Month-to-Month', 'One Year', 'Two Year']}
                />
                <SelectField
                  label="Payment Method"
                  value={form.paymentMethod}
                  onChange={(v) => handleChange('paymentMethod', v)}
                  options={[
                    'Electronic Check',
                    'Mailed Check',
                    'Bank Transfer (Automatic)',
                    'Credit Card (Automatic)',
                  ]}
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5 mt-3.5">
                <NumberField
                  label="Tenure (Months)"
                  value={form.tenure}
                  min={0}
                  max={72}
                  step={1}
                  onChange={(v) => handleChange('tenure', v)}
                />
                <NumberField
                  label="Monthly Charges ($)"
                  value={form.monthlyCharges}
                  min={15}
                  max={150}
                  step={0.5}
                  onChange={(v) => handleChange('monthlyCharges', v)}
                />
                <NumberField
                  label="Total Charges ($)"
                  value={form.totalCharges}
                  min={0}
                  max={10000}
                  step={10}
                  onChange={(v) => handleChange('totalCharges', v)}
                />
              </div>
            </div>

            <div className="pt-2 flex flex-wrap items-center gap-3">
              <button
                type="submit"
                className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 hover:opacity-95 shadow-md shadow-indigo-500/25 transition-all cursor-pointer"
              >
                <Sparkles className="w-4 h-4" />
                Predict Churn
              </button>
              <button
                type="button"
                onClick={() => applyPreset(INITIAL_FORM)}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-sm font-medium text-slate-600 bg-slate-100 hover:bg-slate-200/80 transition-colors cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" />
                Reset
              </button>
            </div>
          </form>
        </Card>

        {/* Prediction Result Panel */}
        <div className="xl:col-span-5 space-y-6">
          <Card title="Simulated Prediction Result" subtitle="Estimated churn risk & action plan">
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="text-xs font-medium uppercase tracking-wider text-slate-400">
                  Churn Probability
                </p>
                <p className="text-4xl font-extrabold text-slate-900 mt-1">
                  {result.probability}%
                </p>
              </div>
              <RiskBadge level={result.riskLevel} size="lg" />
            </div>

            {/* Visual Probability Progress Bar */}
            <div className="mt-5">
              <div className="flex justify-between text-xs text-slate-500 mb-1.5">
                <span>0% (Safe)</span>
                <span>50%</span>
                <span>100% (Certain Churn)</span>
              </div>
              <div className="w-full h-3.5 bg-slate-100 rounded-full overflow-hidden">
                <div
                  className={`h-full rounded-full bg-gradient-to-r ${progressColor} transition-all duration-500`}
                  style={{ width: `${result.probability}%` }}
                />
              </div>
            </div>

            {/* Key Drivers */}
            <div className="mt-6 space-y-3">
              {result.riskFactors.length > 0 && (
                <div className="p-3.5 rounded-xl bg-rose-50/60 border border-rose-100">
                  <div className="flex items-center gap-2 text-xs font-semibold text-rose-800 mb-2">
                    <ShieldAlert className="w-4 h-4 text-rose-600" />
                    Key Risk Drivers
                  </div>
                  <ul className="space-y-1 text-xs text-rose-700 list-disc list-inside">
                    {result.riskFactors.map((factor, idx) => (
                      <li key={idx}>{factor}</li>
                    ))}
                  </ul>
                </div>
              )}

              {result.protectiveFactors.length > 0 && (
                <div className="p-3.5 rounded-xl bg-emerald-50/60 border border-emerald-100">
                  <div className="flex items-center gap-2 text-xs font-semibold text-emerald-800 mb-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                    Protective Factors
                  </div>
                  <ul className="space-y-1 text-xs text-emerald-700 list-disc list-inside">
                    {result.protectiveFactors.map((factor, idx) => (
                      <li key={idx}>{factor}</li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            {/* Retention Recommendations */}
            <div className="mt-6">
              <div className="flex items-center gap-2 text-sm font-semibold text-slate-900 mb-3">
                <Lightbulb className="w-4 h-4 text-indigo-600" />
                Retention Recommendations
              </div>
              <div className="space-y-2.5">
                {result.recommendations.map((rec, idx) => (
                  <div
                    key={idx}
                    className="p-3.5 rounded-xl bg-slate-50 border border-slate-200/70 hover:border-indigo-200 transition-colors"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <p className="text-xs font-semibold text-slate-900">{rec.title}</p>
                      <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-indigo-50 text-indigo-700">
                        {rec.impact}
                      </span>
                    </div>
                    <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                      {rec.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </Card>
        </div>
      </div>

      {/* Saved Prediction History */}
      {predictionHistory.length > 0 && (
        <Card
          title="Recent Simulations"
          subtitle="Saved locally in your browser (localStorage)"
          action={
            <button
              onClick={clearPredictionHistory}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-rose-600 hover:text-rose-700 cursor-pointer"
            >
              <Trash2 className="w-3.5 h-3.5" />
              Clear History
            </button>
          }
        >
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
            {predictionHistory.slice(0, 6).map((item) => (
              <div
                key={item.id}
                onClick={() => {
                  setForm(item.input);
                  setResult(item.result);
                }}
                className="p-3.5 rounded-xl border border-slate-200/80 hover:border-indigo-300 bg-slate-50/50 cursor-pointer transition-all"
              >
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-slate-700">
                    <History className="w-3.5 h-3.5 text-indigo-500" />
                    {item.id}
                  </span>
                  <RiskBadge level={item.result.riskLevel} />
                </div>
                <p className="text-lg font-bold text-slate-900 mt-2">
                  {item.result.probability}% Churn Risk
                </p>
                <p className="text-xs text-slate-500 mt-1 truncate">
                  {item.input.contractType} · {item.input.tenure} mo · ${item.input.monthlyCharges}/mo
                </p>
              </div>
            ))}
          </div>
        </Card>
      )}
    </div>
  );
}

function SelectField({ label, value, onChange, options, disabled = false }) {
  return (
    <label className="block">
      <span className="block text-xs font-medium text-slate-700 mb-1">{label}</span>
      <select
        value={value}
        disabled={disabled}
        onChange={(e) => onChange(e.target.value)}
        className="w-full text-sm bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 focus:outline-none focus:bg-white focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 disabled:opacity-50"
      >
        {options.map((opt) => (
          <option key={opt} value={opt}>
            {opt}
          </option>
        ))}
      </select>
    </label>
  );
}

function NumberField({ label, value, min, max, step, onChange }) {
  return (
    <label className="block">
      <span className="block text-xs font-medium text-slate-700 mb-1">{label}</span>
      <input
        type="number"
        value={value}
        min={min}
        max={max}
        step={step}
        onChange={(e) => onChange(e.target.value)}
        className="w-full text-sm bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 focus:outline-none focus:bg-white focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20"
      />
    </label>
  );
}
