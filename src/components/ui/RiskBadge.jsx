import React from 'react';

const RISK_STYLES = {
  High: 'bg-rose-50 text-rose-700 border-rose-200 ring-rose-500/20',
  Medium: 'bg-amber-50 text-amber-700 border-amber-200 ring-amber-500/20',
  Low: 'bg-emerald-50 text-emerald-700 border-emerald-200 ring-emerald-500/20',
};

const DOT_STYLES = {
  High: 'bg-rose-500',
  Medium: 'bg-amber-500',
  Low: 'bg-emerald-500',
};

export function RiskBadge({ level, size = 'sm' }) {
  const style = RISK_STYLES[level] || RISK_STYLES.Medium;
  const dot = DOT_STYLES[level] || DOT_STYLES.Medium;
  const padding = size === 'lg' ? 'px-3 py-1 text-sm' : 'px-2.5 py-0.5 text-xs';

  return (
    <span
      className={`inline-flex items-center gap-1.5 font-medium rounded-full border ${style} ${padding}`}
    >
      <span className={`w-1.5 h-1.5 rounded-full ${dot}`} />
      {level} Risk
    </span>
  );
}
