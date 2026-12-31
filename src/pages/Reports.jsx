import React, { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Download,
  FileSpreadsheet,
  ShieldCheck,
  AlertTriangle,
  TrendingUp,
  Check,
} from 'lucide-react';
import { Card } from '../components/ui/Card';
import { KpiCard } from '../components/ui/KpiCard';
import { RiskBadge } from '../components/ui/RiskBadge';
import { DASHBOARD_KPIS, MONTHLY_CHURN_TRENDS } from '../data/mockData';
import { useApp } from '../context/AppContext';

function downloadCsv(filename, headers, rows) {
  const escape = (val) => `"${String(val).replace(/"/g, '""')}"`;
  const csvContent = [
    headers.map(escape).join(','),
    ...rows.map((r) => r.map(escape).join(',')),
  ].join('\n');

  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

export function Reports() {
  const { customers } = useApp();
  const navigate = useNavigate();
  const [downloadedTag, setDownloadedTag] = useState(null);

  const highRiskCustomers = useMemo(
    () =>
      customers
        .filter((c) => c.riskLevel === 'High')
        .sort((a, b) => b.churnProbability - a.churnProbability),
    [customers]
  );

  const atRiskMonthlyRevenue = useMemo(
    () => highRiskCustomers.reduce((sum, c) => sum + c.monthlyCharges, 0),
    [highRiskCustomers]
  );

  const triggerDownload = (tag, fn) => {
    fn();
    setDownloadedTag(tag);
    setTimeout(() => setDownloadedTag(null), 2500);
  };

  const exportHighRiskCsv = () => {
    downloadCsv(
      'churniq-high-risk-customers.csv',
      ['Customer ID', 'Name', 'Email', 'Contract Type', 'Tenure (Months)', 'Monthly Charges', 'Churn Probability (%)', 'Risk Level'],
      highRiskCustomers.map((c) => [
        c.id,
        c.name,
        c.email,
        c.contractType,
        c.tenure,
        c.monthlyCharges.toFixed(2),
        c.churnProbability,
        c.riskLevel,
      ])
    );
  };

  const exportAllCustomersCsv = () => {
    downloadCsv(
      'churniq-all-customers.csv',
      ['Customer ID', 'Name', 'Gender', 'Contract Type', 'Internet Service', 'Tenure (Months)', 'Monthly Charges', 'Total Charges', 'Churn Probability (%)', 'Risk Level'],
      customers.map((c) => [
        c.id,
        c.name,
        c.gender,
        c.contractType,
        c.internetService,
        c.tenure,
        c.monthlyCharges.toFixed(2),
        c.totalCharges.toFixed(2),
        c.churnProbability,
        c.riskLevel,
      ])
    );
  };

  const exportMonthlySummaryCsv = () => {
    downloadCsv(
      'churniq-monthly-churn-summary.csv',
      ['Month', 'Churn Rate (%)', 'Churned Customers', 'Retained Customers'],
      MONTHLY_CHURN_TRENDS.map((m) => [m.month, m.churnRate, m.churned, m.retained])
    );
  };

  return (
    <div className="space-y-6">
      {/* Retention & Churn Summary KPIs */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
        <KpiCard
          title="Retention Rate"
          value="73.5%"
          change="+0.7%"
          changeType="positive"
          subtitle="5,186 active accounts"
          icon={ShieldCheck}
          accent="indigo"
        />
        <KpiCard
          title="Annualized Churn"
          value={`${DASHBOARD_KPIS.churnRate}%`}
          change="-1.2%"
          changeType="positive"
          subtitle="1,857 churned total"
          icon={TrendingUp}
          accent="purple"
        />
        <KpiCard
          title="High-Risk Cohort"
          value={highRiskCustomers.length}
          change=">= 65% risk"
          changeType="negative"
          subtitle="Sampled watchlist"
          icon={AlertTriangle}
          accent="rose"
        />
        <KpiCard
          title="Sampled At-Risk MRR"
          value={`$${atRiskMonthlyRevenue.toFixed(0)}`}
          change="Monthly"
          changeType="neutral"
          subtitle="Protected if retained"
          icon={FileSpreadsheet}
          accent="blue"
        />
      </div>

      {/* Export Center */}
      <Card
        title="Export Reports (CSV)"
        subtitle="Download structured CSV datasets for offline analysis and stakeholder sharing"
      >
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <ExportCard
            title="High-Risk Customers"
            description={`${highRiskCustomers.length} accounts flagged at >= 65% churn probability.`}
            downloaded={downloadedTag === 'high'}
            onClick={() => triggerDownload('high', exportHighRiskCsv)}
          />
          <ExportCard
            title="Full Customer Directory"
            description={`All ${customers.length} customer records with contract & billing fields.`}
            downloaded={downloadedTag === 'all'}
            onClick={() => triggerDownload('all', exportAllCustomersCsv)}
          />
          <ExportCard
            title="Monthly Churn Summary"
            description="12-month historical churn rate, churned & retained counts."
            downloaded={downloadedTag === 'monthly'}
            onClick={() => triggerDownload('monthly', exportMonthlySummaryCsv)}
          />
        </div>
      </Card>

      {/* High-Risk Customers Table */}
      <Card
        title="High-Risk Customers Report"
        subtitle="Prioritized list for immediate retention outreach"
        action={
          <button
            onClick={() => triggerDownload('high-table', exportHighRiskCsv)}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold bg-indigo-600 text-white hover:bg-indigo-700 transition-colors cursor-pointer"
          >
            <Download className="w-3.5 h-3.5" />
            Export High-Risk CSV
          </button>
        }
      >
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-200 text-xs font-semibold uppercase tracking-wider text-slate-500">
                <th className="py-3 pr-4">ID</th>
                <th className="py-3 px-4">Customer</th>
                <th className="py-3 px-4">Contract</th>
                <th className="py-3 px-4">Tenure</th>
                <th className="py-3 px-4">Monthly Charges</th>
                <th className="py-3 px-4">Probability</th>
                <th className="py-3 pl-4">Risk Level</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-sm">
              {highRiskCustomers.map((c) => (
                <tr
                  key={c.id}
                  onClick={() => navigate(`/customers/${c.id}`)}
                  className="hover:bg-slate-50 cursor-pointer transition-colors"
                >
                  <td className="py-3.5 pr-4 font-mono text-xs font-semibold text-indigo-600">
                    {c.id}
                  </td>
                  <td className="py-3.5 px-4 font-semibold text-slate-900">{c.name}</td>
                  <td className="py-3.5 px-4 text-slate-600">{c.contractType}</td>
                  <td className="py-3.5 px-4 text-slate-600">{c.tenure} mo</td>
                  <td className="py-3.5 px-4 font-medium text-slate-900">
                    ${c.monthlyCharges.toFixed(2)}
                  </td>
                  <td className="py-3.5 px-4 font-bold text-rose-600">
                    {c.churnProbability}%
                  </td>
                  <td className="py-3.5 pl-4">
                    <RiskBadge level={c.riskLevel} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}

function ExportCard({ title, description, onClick, downloaded }) {
  return (
    <div className="p-4 rounded-2xl border border-slate-200/80 bg-slate-50/70 flex flex-col justify-between gap-4">
      <div>
        <h4 className="text-sm font-semibold text-slate-900">{title}</h4>
        <p className="text-xs text-slate-500 mt-1 leading-relaxed">{description}</p>
      </div>
      <button
        onClick={onClick}
        className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold bg-white border border-slate-200 text-slate-700 hover:border-indigo-300 hover:text-indigo-600 transition-all cursor-pointer"
      >
        {downloaded ? (
          <>
            <Check className="w-4 h-4 text-emerald-600" />
            <span className="text-emerald-600">Downloaded!</span>
          </>
        ) : (
          <>
            <Download className="w-4 h-4" />
            <span>Download CSV</span>
          </>
        )}
      </button>
    </div>
  );
}
