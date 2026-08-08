import React, { useState, useEffect } from 'react';
import { Search, Filter, CheckCircle2, XCircle, Clock, CreditCard, X } from 'lucide-react';

export default function PaymentsPage({ adminToken }) {
  const [payments, setPayments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [selectedPay, setSelectedPay] = useState(null);
  const [statusInput, setStatusInput] = useState('Verified');
  const [notesInput, setNotesInput] = useState('');

  const fetchPayments = async () => {
    setLoading(true);
    try {
      const url = new URL('/api/admin/payments', window.location.origin);
      if (statusFilter !== 'All') url.searchParams.append('status', statusFilter);
      if (search) url.searchParams.append('search', search);

      const res = await fetch(url.toString(), {
        headers: { Authorization: `Bearer ${adminToken}` },
      });
      const data = await res.json();
      if (data.success && data.payments) {
        setPayments(data.payments);
      }
    } catch (err) {
      console.error('Error fetching payments:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPayments();
  }, [adminToken, statusFilter]);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    fetchPayments();
  };

  const handleUpdatePayment = async (e) => {
    e.preventDefault();
    if (!selectedPay) return;
    const id = selectedPay._id || selectedPay.id;

    try {
      const res = await fetch(`/api/admin/payments/${id}/verify`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${adminToken}`,
        },
        body: JSON.stringify({ status: statusInput, notes: notesInput }),
      });
      const data = await res.json();
      if (data.success) {
        setSelectedPay(null);
        fetchPayments();
      }
    } catch (err) {
      console.error('Error updating payment status:', err);
    }
  };

  const openVerifyModal = (pay) => {
    setSelectedPay(pay);
    setStatusInput(pay.status || 'Verified');
    setNotesInput(pay.notes || '');
  };

  const statusBadges = {
    Verified: 'bg-emerald-100 text-emerald-800 border-emerald-200',
    Pending: 'bg-amber-100 text-amber-800 border-amber-200',
    Failed: 'bg-rose-100 text-rose-800 border-rose-200',
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-black text-[#11223f] tracking-tight">Payments & Financial Records</h1>
        <p className="text-slate-500 text-sm mt-1">Audit customer rental deposits, verify bank transfers, and update transaction statuses</p>
      </div>

      {/* Search & Filter Bar */}
      <div className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-xs flex flex-col md:flex-row gap-4 justify-between items-center">
        <form onSubmit={handleSearchSubmit} className="relative w-full md:w-80">
          <Search className="w-4 h-4 absolute left-3.5 top-3 text-slate-400" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search ref, user email, name..."
            className="w-full bg-slate-50 border border-slate-200 focus:border-[#8cc63f] rounded-xl pl-10 pr-4 py-2 text-slate-800 text-xs font-semibold outline-none transition-colors"
          />
        </form>

        <div className="flex items-center gap-2 w-full md:w-auto">
          <Filter className="w-4 h-4 text-slate-400" />
          <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Status:</span>
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs font-bold text-[#11223f] outline-none cursor-pointer"
          >
            <option value="All">All Statuses</option>
            <option value="Verified">Verified</option>
            <option value="Pending">Pending</option>
            <option value="Failed">Failed</option>
          </select>
        </div>
      </div>

      {/* Payments Table */}
      <div className="bg-white rounded-2xl border border-slate-200/80 shadow-xs overflow-hidden">
        {loading ? (
          <div className="p-12 text-center text-slate-500 text-sm font-semibold">Loading payment transactions...</div>
        ) : payments.length === 0 ? (
          <div className="p-12 text-center text-slate-500 text-sm font-semibold">No payment records found.</div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 text-slate-500 font-bold uppercase tracking-wider border-b border-slate-200">
                <tr>
                  <th className="px-6 py-4">Transaction Ref</th>
                  <th className="px-6 py-4">User</th>
                  <th className="px-6 py-4">Type</th>
                  <th className="px-6 py-4">Amount</th>
                  <th className="px-6 py-4">Status</th>
                  <th className="px-6 py-4">Date</th>
                  <th className="px-6 py-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 font-medium text-slate-700">
                {payments.map((pay) => {
                  const payId = pay._id || pay.id;
                  return (
                    <tr key={payId} className="hover:bg-slate-50/80 transition-colors">
                      <td className="px-6 py-4 font-extrabold text-[#11223f]">{pay.transactionRef}</td>
                      <td className="px-6 py-4">
                        <div className="font-bold text-[#11223f]">{pay.userName}</div>
                        <div className="text-[11px] text-slate-400">{pay.userEmail}</div>
                      </td>
                      <td className="px-6 py-4 text-slate-600">{pay.paymentType || 'Rental Payment'}</td>
                      <td className="px-6 py-4 font-black text-[#11223f]">£{pay.amount}</td>
                      <td className="px-6 py-4">
                        <span
                          className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-bold border ${
                            statusBadges[pay.status] || 'bg-slate-100 text-slate-700 border-slate-200'
                          }`}
                        >
                          {pay.status}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-slate-500">
                        {pay.createdAt ? new Date(pay.createdAt).toLocaleDateString() : 'N/A'}
                      </td>
                      <td className="px-6 py-4 text-right">
                        <button
                          onClick={() => openVerifyModal(pay)}
                          className="px-3 py-1.5 bg-[#11223f] hover:bg-[#1a3258] text-white rounded-lg text-xs font-bold transition-colors cursor-pointer"
                        >
                          Verify / Edit
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Verify / Edit Modal */}
      {selectedPay && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 space-y-6 relative shadow-2xl border border-slate-200">
            <button
              onClick={() => setSelectedPay(null)}
              className="absolute top-6 right-6 text-slate-400 hover:text-slate-600 cursor-pointer p-1"
            >
              <X className="w-6 h-6" />
            </button>

            <div className="border-b border-slate-200 pb-3">
              <span className="text-xs font-extrabold text-[#8cc63f] uppercase tracking-wider block">Verify Payment</span>
              <h2 className="text-xl font-black text-[#11223f] tracking-tight">{selectedPay.transactionRef}</h2>
            </div>

            <form onSubmit={handleUpdatePayment} className="space-y-4 text-xs font-semibold">
              <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 space-y-2">
                <div className="flex justify-between">
                  <span className="text-slate-400">Payer Name:</span>
                  <span className="text-[#11223f] font-extrabold">{selectedPay.userName}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Email:</span>
                  <span className="text-[#11223f] font-bold">{selectedPay.userEmail}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Total Amount:</span>
                  <span className="text-[#11223f] font-black text-sm">£{selectedPay.amount}</span>
                </div>
              </div>

              <div>
                <label className="block text-slate-500 mb-1 font-bold">Transaction Verification Status</label>
                <select
                  value={statusInput}
                  onChange={(e) => setStatusInput(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5 text-slate-800 outline-none font-bold"
                >
                  <option value="Verified">Verified</option>
                  <option value="Pending">Pending</option>
                  <option value="Failed">Failed</option>
                </select>
              </div>

              <div>
                <label className="block text-slate-500 mb-1 font-bold">Admin Audit Notes</label>
                <textarea
                  rows={3}
                  value={notesInput}
                  onChange={(e) => setNotesInput(e.target.value)}
                  placeholder="e.g. Bank statement matches transaction ref..."
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5 text-slate-800 outline-none"
                />
              </div>

              <div className="pt-2 flex justify-end gap-3 border-t border-slate-200">
                <button
                  type="button"
                  onClick={() => setSelectedPay(null)}
                  className="px-4 py-2 bg-slate-100 text-slate-700 font-bold rounded-xl cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-[#8cc63f] text-[#11223f] font-extrabold rounded-xl cursor-pointer shadow-xs"
                >
                  Update Status
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
