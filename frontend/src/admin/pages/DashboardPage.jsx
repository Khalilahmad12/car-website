import React, { useState, useEffect } from 'react';
import { FileText, Clock, CheckCircle2, XCircle, CreditCard, Calendar, RefreshCw } from 'lucide-react';

export default function DashboardPage({ adminToken, onNavigate }) {
  const [stats, setStats] = useState({
    totalApplications: 0,
    pendingApplications: 0,
    approvedApplications: 0,
    rejectedApplications: 0,
    paymentsReceived: 0,
    pickupScheduled: 0,
  });
  const [loading, setLoading] = useState(true);

  const fetchStats = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/admin/stats', {
        headers: { Authorization: `Bearer ${adminToken}` },
      });
      const data = await res.json();
      if (data.success && data.stats) {
        setStats(data.stats);
      }
    } catch (err) {
      console.error('Error fetching dashboard stats:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStats();
  }, [adminToken]);

  const cards = [
    {
      title: 'Total Applications',
      value: stats.totalApplications,
      icon: <FileText className="w-6 h-6 text-indigo-600" />,
      bgColor: 'bg-indigo-50 border-indigo-200',
      action: 'applications',
    },
    {
      title: 'Pending Applications',
      value: stats.pendingApplications,
      icon: <Clock className="w-6 h-6 text-amber-600" />,
      bgColor: 'bg-amber-50 border-amber-200',
      action: 'applications',
    },
    {
      title: 'Approved Applications',
      value: stats.approvedApplications,
      icon: <CheckCircle2 className="w-6 h-6 text-emerald-600" />,
      bgColor: 'bg-emerald-50 border-emerald-200',
      action: 'applications',
    },
    {
      title: 'Rejected Applications',
      value: stats.rejectedApplications,
      icon: <XCircle className="w-6 h-6 text-rose-600" />,
      bgColor: 'bg-rose-50 border-rose-200',
      action: 'applications',
    },
    {
      title: 'Payments Received',
      value: stats.paymentsReceived,
      icon: <CreditCard className="w-6 h-6 text-blue-600" />,
      bgColor: 'bg-blue-50 border-blue-200',
      action: 'payments',
    },
    {
      title: 'Pickup Scheduled',
      value: stats.pickupScheduled,
      icon: <Calendar className="w-6 h-6 text-purple-600" />,
      bgColor: 'bg-purple-50 border-purple-200',
      action: 'pickup',
    },
  ];

  return (
    <div className="space-y-8">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-[#11223f] tracking-tight">Admin Dashboard</h1>
          <p className="text-slate-500 text-sm mt-1">Overview of customer applications, payments, and scheduling</p>
        </div>
        <button
          onClick={fetchStats}
          disabled={loading}
          className="inline-flex items-center gap-2 px-4 py-2 bg-white border border-slate-200 hover:border-slate-300 rounded-xl text-slate-700 font-bold text-xs shadow-xs cursor-pointer transition-all self-start sm:self-auto"
        >
          <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
          Refresh Stats
        </button>
      </div>

      {/* Summary Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {cards.map((card, idx) => (
          <div
            key={idx}
            onClick={() => onNavigate && onNavigate(card.action)}
            className={`p-6 rounded-2xl border ${card.bgColor} shadow-xs hover:shadow-md transition-all cursor-pointer flex items-center justify-between`}
          >
            <div className="space-y-2">
              <span className="text-xs font-bold text-slate-500 uppercase tracking-wider block">
                {card.title}
              </span>
              <p className="text-3xl font-black text-[#11223f]">
                {loading ? '...' : card.value}
              </p>
            </div>
            <div className="p-3 bg-white/80 rounded-2xl shadow-xs">
              {card.icon}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
