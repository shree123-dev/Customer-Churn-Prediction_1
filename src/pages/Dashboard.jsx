import React from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Users,
  UserCheck,
  UserMinus,
  Percent,
  ArrowUpRight,
  AlertTriangle,
} from 'lucide-react';
import {
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Tooltip,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  BarChart,
  Bar,
  Legend,
} from 'recharts';
import { KpiCard } from '../components/ui/KpiCard';
import { Card } from '../components/ui/Card';
import { RiskBadge } from '../components/ui/RiskBadge';
import {
  DASHBOARD_KPIS,
  CHURN_DISTRIBUTION,
  MONTHLY_CHURN_TRENDS,
  CUSTOMER_SEGMENTS,
  CONTRACT_VS_CHURN,
} from '../data/mockData';
import { useApp } from '../context/AppContext';

export function Dashboard() {
  const navigate = useNavigate();
  const { customers } = useApp();

  const highRiskCustomers = customers
    .filter((c) => c.riskLevel === 'High')
    .sort((a, b) => b.churnProbability - a.churnProbability)
    .slice(0, 5);

  return (
    <div className="space-y-6">
      {/* KPI Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 sm:gap-6">
        <KpiCard
          title="Total Customers"
          value={DASHBOARD_KPIS.totalCustomers.toLocaleString()}
          change="+4.2%"
          changeType="positive"
          subtitle="vs last quarter"
          icon={Users}
          accent="blue"
        />
        <KpiCard
          title="Active Customers"
          value={DASHBOARD_KPIS.activeCustomers.toLocaleString()}
          change="+2.8%"
          changeType="positive"
          subtitle="73.6% retained"
          icon={UserCheck}
          accent="indigo"
        />
        <KpiCard
          title="Churned Customers"
          value={DASHBOARD_KPIS.churnedCustomers.toLocaleString()}
          change="-1.4%"
          changeType="negative"
          subtitle="158 this month"
          icon={UserMinus}
          accent="rose"
        />
        <KpiCard
          title="Churn Rate"
          value={`${DASHBOARD_KPIS.churnRate}%`}
          change="-0.7%"
          changeType="positive"
          subtitle="vs Nov (27.2%)"
          icon={Percent}
          accent="purple"
        />
      </div>

      {/* Row 1: Monthly Churn Trends + Churn Distribution Donut */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card
          title="Monthly Churn Trends"
          subtitle="12-month churn rate (%) and churned customer volume"
          className="lg:col-span-2"
        >
          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={MONTHLY_CHURN_TRENDS} margin={{ top: 10, right: 16, left: -12, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" vertical={false} />
                <XAxis dataKey="month" tick={{ fontSize: 12, fill: '#64748b' }} axisLine={false} tickLine={false} />
                <YAxis
                  tick={{ fontSize: 12, fill: '#64748b' }}
                  axisLine={false}
                  tickLine={false}
                  domain={[20, 32]}
                  unit="%"
                />
                <Tooltip
                  contentStyle={{
                    borderRadius: '12px',
                    border: '1px solid #e2e8f0',
                    boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.08)',
                  }}
                />
                <Legend wrapperStyle={{ fontSize: '12px' }} />
                <Line
                  type="monotone"
                  dataKey="churnRate"
                  name="Churn Rate (%)"
                  stroke="#4f46e5"
                  strokeWidth={3}
                  dot={{ r: 4, fill: '#4f46e5', strokeWidth: 2, stroke: '#fff' }}
                  activeDot={{ r: 6 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <Card
          title="Churn Distribution"
          subtitle="Active vs Churned customer split"
        >
          <div className="h-60 w-full relative">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={CHURN_DISTRIBUTION}
                  dataKey="value"
                  nameKey="name"
                  cx="50%"
                  cy="50%"
                  innerRadius={62}
                  outerRadius={88}
                  paddingAngle={4}
                >
                  {CHURN_DISTRIBUTION.map((entry) => (
                    <Cell key={entry.name} fill={entry.color} stroke="none" />
                  ))}
                </Pie>
                <Tooltip
                  formatter={(value) => value.toLocaleString()}
                  contentStyle={{
                    borderRadius: '12px',
                    border: '1px solid #e2e8f0',
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
            <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
              <span className="text-2xl font-bold text-slate-900">26.5%</span>
              <span className="text-xs text-slate-500">Churn Rate</span>
            </div>
          </div>

          <div className="mt-2 space-y-2">
            {CHURN_DISTRIBUTION.map((item) => (
              <div key={item.name} className="flex items-center justify-between text-sm">
                <div className="flex items-center gap-2">
                  <span
                    className="w-3 h-3 rounded-full"
                    style={{ backgroundColor: item.color }}
                  />
                  <span className="text-slate-600">{item.name}</span>
                </div>
                <span className="font-semibold text-slate-900">
                  {item.value.toLocaleString()}
                </span>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Row 2: Customer Segments Bar Chart + Contract Type vs Churn */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card
          title="Customer Segments"
          subtitle="Active vs Churned customers across key segments"
        >
          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={CUSTOMER_SEGMENTS} margin={{ top: 10, right: 12, left: -12, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" vertical={false} />
                <XAxis dataKey="segment" tick={{ fontSize: 11, fill: '#64748b' }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 12, fill: '#64748b' }} axisLine={false} tickLine={false} />
                <Tooltip
                  contentStyle={{
                    borderRadius: '12px',
                    border: '1px solid #e2e8f0',
                  }}
                />
                <Legend wrapperStyle={{ fontSize: '12px' }} />
                <Bar dataKey="active" name="Active" fill="#3b82f6" radius={[6, 6, 0, 0]} />
                <Bar dataKey="churned" name="Churned" fill="#8b5cf6" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <Card
          title="Contract Type vs Churn Analysis"
          subtitle="Retention impact of contract duration"
        >
          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={CONTRACT_VS_CHURN} margin={{ top: 10, right: 12, left: -12, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" vertical={false} />
                <XAxis dataKey="contract" tick={{ fontSize: 12, fill: '#64748b' }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 12, fill: '#64748b' }} axisLine={false} tickLine={false} />
                <Tooltip
                  contentStyle={{
                    borderRadius: '12px',
                    border: '1px solid #e2e8f0',
                  }}
                />
                <Legend wrapperStyle={{ fontSize: '12px' }} />
                <Bar dataKey="retained" name="Retained" fill="#4f46e5" radius={[6, 6, 0, 0]} />
                <Bar dataKey="churned" name="Churned" fill="#f43f5e" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>
      </div>

      {/* High-Risk Watchlist Preview */}
      <Card
        title="Immediate Attention: Top High-Risk Accounts"
        subtitle="Customers with highest simulated churn probability"
        action={
          <button
            onClick={() => navigate('/customers')}
            className="inline-flex items-center gap-1 text-xs font-semibold text-indigo-600 hover:text-indigo-700 cursor-pointer"
          >
            View All Customers
            <ArrowUpRight className="w-4 h-4" />
          </button>
        }
      >
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-100 text-xs font-semibold uppercase tracking-wider text-slate-500">
                <th className="py-3 pr-4">Customer</th>
                <th className="py-3 px-4">Contract</th>
                <th className="py-3 px-4">Tenure</th>
                <th className="py-3 px-4">Monthly Charges</th>
                <th className="py-3 px-4">Churn Probability</th>
                <th className="py-3 pl-4">Risk Level</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-sm">
              {highRiskCustomers.map((customer) => (
                <tr
                  key={customer.id}
                  onClick={() => navigate(`/customers/${customer.id}`)}
                  className="hover:bg-slate-50/90 transition-colors cursor-pointer"
                >
                  <td className="py-3.5 pr-4">
                    <div className="flex items-center gap-2.5">
                      <div className="w-8 h-8 rounded-full bg-rose-50 text-rose-600 flex items-center justify-center">
                        <AlertTriangle className="w-4 h-4" />
                      </div>
                      <div>
                        <p className="font-semibold text-slate-900">{customer.name}</p>
                        <p className="text-xs text-slate-500">{customer.id}</p>
                      </div>
                    </div>
                  </td>
                  <td className="py-3.5 px-4 text-slate-600">{customer.contractType}</td>
                  <td className="py-3.5 px-4 text-slate-600">{customer.tenure} mo</td>
                  <td className="py-3.5 px-4 font-medium text-slate-900">
                    ${customer.monthlyCharges.toFixed(2)}
                  </td>
                  <td className="py-3.5 px-4">
                    <div className="flex items-center gap-2">
                      <div className="w-20 h-2 bg-slate-100 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-rose-500 rounded-full"
                          style={{ width: `${customer.churnProbability}%` }}
                        />
                      </div>
                      <span className="font-semibold text-rose-600">
                        {customer.churnProbability}%
                      </span>
                    </div>
                  </td>
                  <td className="py-3.5 pl-4">
                    <RiskBadge level={customer.riskLevel} />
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
