import React, { useMemo, useState } from 'react';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
} from 'recharts';
import { Filter, Layers, Clock, DollarSign, PieChart as PieIcon } from 'lucide-react';
import { Card } from '../components/ui/Card';
import {
  CUSTOMER_SEGMENTS,
  TENURE_ANALYSIS,
  CHARGES_ANALYSIS,
} from '../data/mockData';
import { useApp } from '../context/AppContext';

const RISK_COLORS = {
  Low: '#10b981',
  Medium: '#f59e0b',
  High: '#f43f5e',
};

export function CustomerAnalytics() {
  const { customers } = useApp();
  const [contractFilter, setContractFilter] = useState('All');
  const [internetFilter, setInternetFilter] = useState('All');
  const [tenureMetric, setTenureMetric] = useState('churnRate'); // 'churnRate' | 'customers'

  const filteredCustomers = useMemo(() => {
    return customers.filter((c) => {
      if (contractFilter !== 'All' && c.contractType !== contractFilter) return false;
      if (internetFilter !== 'All' && c.internetService !== internetFilter) return false;
      return true;
    });
  }, [customers, contractFilter, internetFilter]);

  const riskBreakdown = useMemo(() => {
    const counts = { Low: 0, Medium: 0, High: 0 };
    filteredCustomers.forEach((c) => {
      counts[c.riskLevel] = (counts[c.riskLevel] || 0) + 1;
    });
    return Object.entries(counts).map(([name, value]) => ({
      name: `${name} Risk`,
      value,
      color: RISK_COLORS[name],
    }));
  }, [filteredCustomers]);

  const avgProb = useMemo(() => {
    if (!filteredCustomers.length) return 0;
    const sum = filteredCustomers.reduce((acc, c) => acc + c.churnProbability, 0);
    return Math.round(sum / filteredCustomers.length);
  }, [filteredCustomers]);

  const avgCharge = useMemo(() => {
    if (!filteredCustomers.length) return 0;
    const sum = filteredCustomers.reduce((acc, c) => acc + c.monthlyCharges, 0);
    return (sum / filteredCustomers.length).toFixed(2);
  }, [filteredCustomers]);

  return (
    <div className="space-y-6">
      {/* Interactive Filter Bar */}
      <div className="bg-white rounded-2xl border border-slate-200/80 p-4 sm:p-5 shadow-sm flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-2.5">
          <div className="p-2 rounded-xl bg-indigo-50 text-indigo-600">
            <Filter className="w-4 h-4" />
          </div>
          <div>
            <h2 className="text-sm font-semibold text-slate-900">Cohort Filters</h2>
            <p className="text-xs text-slate-500">
              Showing {filteredCustomers.length} of {customers.length} sampled profiles
              {' · '}Avg Risk: <span className="font-semibold text-indigo-600">{avgProb}%</span>
              {' · '}Avg Spend: <span className="font-semibold text-slate-800">${avgCharge}/mo</span>
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <select
            value={contractFilter}
            onChange={(e) => setContractFilter(e.target.value)}
            className="text-sm bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
          >
            <option value="All">All Contracts</option>
            <option value="Month-to-Month">Month-to-Month</option>
            <option value="One Year">One Year</option>
            <option value="Two Year">Two Year</option>
          </select>

          <select
            value={internetFilter}
            onChange={(e) => setInternetFilter(e.target.value)}
            className="text-sm bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
          >
            <option value="All">All Internet Tiers</option>
            <option value="Fiber Optic">Fiber Optic</option>
            <option value="DSL">DSL</option>
            <option value="No">No Internet</option>
          </select>

          {(contractFilter !== 'All' || internetFilter !== 'All') && (
            <button
              onClick={() => {
                setContractFilter('All');
                setInternetFilter('All');
              }}
              className="text-xs font-semibold text-indigo-600 hover:text-indigo-700 px-2.5 py-2 cursor-pointer"
            >
              Reset
            </button>
          )}
        </div>
      </div>

      {/* Row 1: Customer Segmentation & Filtered Churn Risk Distribution */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card
          title="Customer Segmentation"
          subtitle="Active vs Churned volume and average monthly spend"
          className="lg:col-span-2"
          action={<Layers className="w-4 h-4 text-slate-400" />}
        >
          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={CUSTOMER_SEGMENTS} layout="vertical" margin={{ top: 5, right: 20, left: 20, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" horizontal={false} />
                <XAxis type="number" tick={{ fontSize: 12, fill: '#64748b' }} axisLine={false} tickLine={false} />
                <YAxis
                  dataKey="segment"
                  type="category"
                  width={120}
                  tick={{ fontSize: 11, fill: '#475569' }}
                  axisLine={false}
                  tickLine={false}
                />
                <Tooltip contentStyle={{ borderRadius: '12px', border: '1px solid #e2e8f0' }} />
                <Legend wrapperStyle={{ fontSize: '12px' }} />
                <Bar dataKey="active" name="Active" stackId="a" fill="#4f46e5" radius={[0, 0, 0, 0]} />
                <Bar dataKey="churned" name="Churned" stackId="a" fill="#a855f7" radius={[0, 6, 6, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <Card
          title="Filtered Risk Distribution"
          subtitle="Cohort breakdown by churn risk tier"
          action={<PieIcon className="w-4 h-4 text-slate-400" />}
        >
          <div className="h-56 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={riskBreakdown}
                  dataKey="value"
                  nameKey="name"
                  cx="50%"
                  cy="50%"
                  innerRadius={52}
                  outerRadius={80}
                  paddingAngle={4}
                >
                  {riskBreakdown.map((entry) => (
                    <Cell key={entry.name} fill={entry.color} stroke="none" />
                  ))}
                </Pie>
                <Tooltip contentStyle={{ borderRadius: '12px', border: '1px solid #e2e8f0' }} />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="space-y-2 mt-2">
            {riskBreakdown.map((item) => (
              <div key={item.name} className="flex items-center justify-between text-sm">
                <div className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }} />
                  <span className="text-slate-600">{item.name}</span>
                </div>
                <span className="font-semibold text-slate-900">{item.value}</span>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Row 2: Tenure Analysis & Monthly Charges Analysis */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card
          title="Tenure Analysis"
          subtitle="Churn drops sharply after 24 months of tenure"
          action={
            <div className="inline-flex rounded-xl bg-slate-100 p-1">
              <button
                onClick={() => setTenureMetric('churnRate')}
                className={`px-2.5 py-1 text-xs font-medium rounded-lg transition-all cursor-pointer ${
                  tenureMetric === 'churnRate' ? 'bg-white text-indigo-600 shadow-xs' : 'text-slate-600'
                }`}
              >
                Churn %
              </button>
              <button
                onClick={() => setTenureMetric('customers')}
                className={`px-2.5 py-1 text-xs font-medium rounded-lg transition-all cursor-pointer ${
                  tenureMetric === 'customers' ? 'bg-white text-indigo-600 shadow-xs' : 'text-slate-600'
                }`}
              >
                Volume
              </button>
            </div>
          }
        >
          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={TENURE_ANALYSIS} margin={{ top: 10, right: 16, left: -10, bottom: 0 }}>
                <defs>
                  <linearGradient id="tenureGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#4f46e5" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#4f46e5" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" vertical={false} />
                <XAxis dataKey="range" tick={{ fontSize: 12, fill: '#64748b' }} axisLine={false} tickLine={false} />
                <YAxis
                  tick={{ fontSize: 12, fill: '#64748b' }}
                  axisLine={false}
                  tickLine={false}
                  unit={tenureMetric === 'churnRate' ? '%' : ''}
                />
                <Tooltip contentStyle={{ borderRadius: '12px', border: '1px solid #e2e8f0' }} />
                <Area
                  type="monotone"
                  dataKey={tenureMetric}
                  name={tenureMetric === 'churnRate' ? 'Churn Rate (%)' : 'Customers'}
                  stroke="#4f46e5"
                  strokeWidth={2.5}
                  fill="url(#tenureGrad)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
          <div className="mt-3 flex items-center gap-2 text-xs text-slate-500">
            <Clock className="w-4 h-4 text-indigo-500" />
            <span>0–6 month customers account for the highest churn concentration (52.8%).</span>
          </div>
        </Card>

        <Card
          title="Monthly Charges Analysis"
          subtitle="Active vs Churned distribution across monthly billing brackets"
          action={<DollarSign className="w-4 h-4 text-slate-400" />}
        >
          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={CHARGES_ANALYSIS} margin={{ top: 10, right: 16, left: -10, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" vertical={false} />
                <XAxis dataKey="bracket" tick={{ fontSize: 12, fill: '#64748b' }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 12, fill: '#64748b' }} axisLine={false} tickLine={false} />
                <Tooltip contentStyle={{ borderRadius: '12px', border: '1px solid #e2e8f0' }} />
                <Legend wrapperStyle={{ fontSize: '12px' }} />
                <Bar dataKey="active" name="Active" fill="#3b82f6" radius={[6, 6, 0, 0]} />
                <Bar dataKey="churned" name="Churned" fill="#f43f5e" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
          <div className="mt-3 flex items-center gap-2 text-xs text-slate-500">
            <DollarSign className="w-4 h-4 text-rose-500" />
            <span>Bills above $75/month show a 35%+ churn rate without annual lock-in.</span>
          </div>
        </Card>
      </div>
    </div>
  );
}
