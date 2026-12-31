import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
  ArrowLeft,
  Mail,
  Phone,
  MapPin,
  CreditCard,
  ShieldCheck,
  Activity,
  Lightbulb,
  Clock,
} from 'lucide-react';
import { Card } from '../components/ui/Card';
import { RiskBadge } from '../components/ui/RiskBadge';
import { useApp } from '../context/AppContext';
import { generateRecommendations } from '../utils/churnSimulator';

export function CustomerDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { customers } = useApp();

  const customer = customers.find((c) => c.id === id);

  if (!customer) {
    return (
      <Card>
        <div className="text-center py-12">
          <p className="text-lg font-semibold text-slate-900">Customer not found</p>
          <p className="text-sm text-slate-500 mt-1">
            No record found for ID "{id}".
          </p>
          <button
            onClick={() => navigate('/customers')}
            className="mt-4 inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-indigo-600 text-white text-sm font-medium hover:bg-indigo-700 cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Database
          </button>
        </div>
      </Card>
    );
  }

  const recommendations = generateRecommendations(customer, customer.riskLevel);
  const barColor =
    customer.riskLevel === 'High'
      ? 'from-rose-500 to-red-600'
      : customer.riskLevel === 'Medium'
      ? 'from-amber-400 to-orange-500'
      : 'from-emerald-400 to-teal-500';

  return (
    <div className="space-y-6">
      <button
        onClick={() => navigate('/customers')}
        className="inline-flex items-center gap-2 text-sm font-medium text-slate-600 hover:text-indigo-600 transition-colors cursor-pointer"
      >
        <ArrowLeft className="w-4 h-4" />
        Back to Customer Database
      </button>

      {/* Top Hero Card */}
      <div className="bg-white rounded-2xl border border-slate-200/80 p-6 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-600 via-indigo-600 to-purple-600 flex items-center justify-center text-xl font-bold text-white shadow-md">
            {customer.name
              .split(' ')
              .map((n) => n[0])
              .join('')
              .slice(0, 2)}
          </div>
          <div>
            <div className="flex flex-wrap items-center gap-2.5">
              <h2 className="text-xl font-bold text-slate-900">{customer.name}</h2>
              <span className="font-mono text-xs font-semibold px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-700">
                {customer.id}
              </span>
              <RiskBadge level={customer.riskLevel} />
            </div>
            <div className="flex flex-wrap items-center gap-4 mt-2 text-xs text-slate-500">
              <span className="inline-flex items-center gap-1">
                <Mail className="w-3.5 h-3.5" /> {customer.email}
              </span>
              <span className="inline-flex items-center gap-1">
                <Phone className="w-3.5 h-3.5" /> {customer.phone}
              </span>
              <span className="inline-flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5" /> {customer.location}
              </span>
            </div>
          </div>
        </div>

        {/* Churn Probability Box */}
        <div className="min-w-56 p-4 rounded-2xl bg-slate-50 border border-slate-200/80">
          <div className="flex items-center justify-between text-xs text-slate-500">
            <span>Simulated Churn Probability</span>
            <span className="font-semibold text-slate-900">{customer.churnProbability}%</span>
          </div>
          <div className="w-full h-2.5 bg-slate-200 rounded-full overflow-hidden mt-2">
            <div
              className={`h-full rounded-full bg-gradient-to-r ${barColor}`}
              style={{ width: `${customer.churnProbability}%` }}
            />
          </div>
          <p className="text-[11px] text-slate-400 mt-1.5">
            Last active: {customer.lastActive} · {customer.supportTickets} support tickets
          </p>
        </div>
      </div>

      {/* Info Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card title="Personal Information">
          <dl className="space-y-3 text-sm">
            <DetailRow label="Gender" value={customer.gender} />
            <DetailRow label="Senior Citizen" value={customer.seniorCitizen} />
            <DetailRow label="Partner" value={customer.partner} />
            <DetailRow label="Dependents" value={customer.dependents} />
            <DetailRow label="Location" value={customer.location} />
          </dl>
        </Card>

        <Card title="Subscription Details" action={<ShieldCheck className="w-4 h-4 text-indigo-500" />}>
          <dl className="space-y-3 text-sm">
            <DetailRow label="Contract Type" value={customer.contractType} />
            <DetailRow label="Tenure" value={`${customer.tenure} months`} />
            <DetailRow label="Phone Service" value={customer.phoneService} />
            <DetailRow label="Internet Service" value={customer.internetService} />
            <DetailRow label="Online Security" value={customer.onlineSecurity} />
            <DetailRow label="Tech Support" value={customer.techSupport} />
          </dl>
        </Card>

        <Card title="Payment Information" action={<CreditCard className="w-4 h-4 text-blue-500" />}>
          <dl className="space-y-3 text-sm">
            <DetailRow label="Payment Method" value={customer.paymentMethod} />
            <DetailRow label="Monthly Charges" value={`$${customer.monthlyCharges.toFixed(2)}`} />
            <DetailRow label="Total Charges" value={`$${customer.totalCharges.toFixed(2)}`} />
            <DetailRow label="Account Status" value={customer.status} />
            <DetailRow label="Support Tickets" value={`${customer.supportTickets} logged`} />
          </dl>
        </Card>
      </div>

      {/* Activity & Recommendations */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card title="Customer Activity" subtitle="Recent account & billing events" action={<Activity className="w-4 h-4 text-slate-400" />}>
          <div className="space-y-4">
            {customer.activityLog.map((item, idx) => (
              <div key={idx} className="flex items-start gap-3">
                <div className="p-2 rounded-lg bg-indigo-50 text-indigo-600 mt-0.5">
                  <Clock className="w-3.5 h-3.5" />
                </div>
                <div>
                  <p className="text-sm font-medium text-slate-800">{item.event}</p>
                  <p className="text-xs text-slate-400 mt-0.5">{item.date}</p>
                </div>
              </div>
            ))}
          </div>
        </Card>

        <Card
          title="Retention Recommendations"
          subtitle="Suggested next-best actions for this profile"
          action={<Lightbulb className="w-4 h-4 text-amber-500" />}
        >
          <div className="space-y-3">
            {recommendations.map((rec, idx) => (
              <div
                key={idx}
                className="p-3.5 rounded-xl bg-slate-50 border border-slate-200/70"
              >
                <div className="flex items-center justify-between gap-2">
                  <p className="text-sm font-semibold text-slate-900">{rec.title}</p>
                  <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-indigo-50 text-indigo-700">
                    {rec.impact}
                  </span>
                </div>
                <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                  {rec.description}
                </p>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}

function DetailRow({ label, value }) {
  return (
    <div className="flex items-center justify-between gap-4 border-b border-slate-100 pb-2 last:border-none last:pb-0">
      <dt className="text-slate-500">{label}</dt>
      <dd className="font-medium text-slate-900 text-right">{value}</dd>
    </div>
  );
}
