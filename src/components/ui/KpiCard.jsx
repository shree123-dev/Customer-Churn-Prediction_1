import React from 'react';
import { TrendingUp, TrendingDown } from 'lucide-react';

const ACCENT_MAP = {
  blue: 'bg-blue-50 text-blue-600 ring-blue-100',
  indigo: 'bg-indigo-50 text-indigo-600 ring-indigo-100',
  purple: 'bg-purple-50 text-purple-600 ring-purple-100',
  rose: 'bg-rose-50 text-rose-600 ring-rose-100',
  emerald: 'bg-emerald-50 text-emerald-600 ring-emerald-100',
};

export function KpiCard({
  title,
  value,
  change,
  changeType = 'positive', // 'positive' | 'negative' | 'neutral'
  subtitle,
  icon: Icon,
  accent = 'indigo',
}) {
  const iconBg = ACCENT_MAP[accent] || ACCENT_MAP.indigo;

  const badgeClass =
    changeType === 'positive'
      ? 'text-emerald-700 bg-emerald-50'
      : changeType === 'negative'
      ? 'text-rose-700 bg-rose-50'
      : 'text-slate-600 bg-slate-100';

  return (
    <div className="bg-white rounded-2xl border border-slate-200/80 p-5 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-200">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-xs font-medium uppercase tracking-wider text-slate-500">{title}</p>
          <p className="text-2xl sm:text-3xl font-bold text-slate-900 mt-2 tracking-tight">
            {value}
          </p>
        </div>
        {Icon && (
          <div className={`p-3 rounded-xl ring-1 ${iconBg}`}>
            <Icon className="w-5 h-5" />
          </div>
        )}
      </div>

      <div className="mt-4 flex items-center justify-between gap-2 text-xs">
        {change && (
          <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full font-semibold ${badgeClass}`}>
            {changeType === 'positive' ? (
              <TrendingUp className="w-3.5 h-3.5" />
            ) : (
              <TrendingDown className="w-3.5 h-3.5" />
            )}
            {change}
          </span>
        )}
        {subtitle && <span className="text-slate-400 truncate">{subtitle}</span>}
      </div>
    </div>
  );
}
