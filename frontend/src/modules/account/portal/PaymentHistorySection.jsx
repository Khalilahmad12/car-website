import React, { useState } from 'react';
import { CreditCard, CheckCircle2, Download, Search, FileText, X, Printer } from 'lucide-react';

export default function PaymentHistorySection({ onMakePaymentClick }) {
  const [payments] = useState([
    {
      id: 'TXN-90812',
      date: '15 July 2026',
      description: 'Monthly Rental - Peugeot 5008 (26-R2B-99)',
      amount: '£380.00',
      method: 'Direct Debit (*4821)',
      status: 'Completed',
      statusColor: 'bg-emerald-50 text-emerald-800 border-emerald-200'
    },
    {
      id: 'TXN-87114',
      date: '15 June 2026',
      description: 'Monthly Rental - Peugeot 5008 (26-R2B-99)',
      amount: '£380.00',
      method: 'Direct Debit (*4821)',
      status: 'Completed',
      statusColor: 'bg-emerald-50 text-emerald-800 border-emerald-200'
    },
    {
      id: 'TXN-82001',
      date: '15 May 2026',
      description: 'Monthly Rental - Peugeot 5008 (26-R2B-99)',
      amount: '£380.00',
      method: 'Direct Debit (*4821)',
      status: 'Completed',
      statusColor: 'bg-emerald-50 text-emerald-800 border-emerald-200'
    },
    {
      id: 'TXN-79410',
      date: '15 April 2026',
      description: 'Monthly Rental - Peugeot 5008 (26-R2B-99)',
      amount: '£380.00',
      method: 'Debit Card (*1190)',
      status: 'Completed',
      statusColor: 'bg-emerald-50 text-emerald-800 border-emerald-200'
    },
    {
      id: 'TXN-72109',
      date: '12 January 2026',
      description: 'Initial Deposit & Administration Fee',
      amount: '£500.00',
      method: 'Debit Card (*1190)',
      status: 'Completed',
      statusColor: 'bg-emerald-50 text-emerald-800 border-emerald-200'
    }
  ]);

  const [searchTerm, setSearchTerm] = useState('');
  const [selectedReceipt, setSelectedReceipt] = useState(null);

  const filteredPayments = payments.filter(
    (p) =>
      p.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      p.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      p.date.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-4 border-b border-slate-100">
        <div>
          <h2 className="text-2xl font-black text-[#0b121b] tracking-tight">Payment History</h2>
          <p className="text-slate-500 text-sm mt-0.5">
            Review your full monthly rental payments, receipts, and initial security deposits.
          </p>
        </div>
        {onMakePaymentClick && (
          <button
            onClick={onMakePaymentClick}
            className="bg-[#8cc63f] hover:bg-[#7bb332] text-[#0b121b] font-bold px-4 py-2.5 rounded-xl text-xs flex items-center justify-center gap-2 transition-all cursor-pointer shadow-xs"
          >
            <CreditCard className="w-4 h-4" />
            <span>Make Manual Payment</span>
          </button>
        )}
      </div>

      {/* Stats Summary */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-xs">
          <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">
            Total Paid to Date
          </span>
          <span className="text-2xl font-black text-[#0b121b] mt-1 block">£2,020.00</span>
        </div>
        <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-xs">
          <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">
            Next Payment Amount
          </span>
          <span className="text-2xl font-black text-emerald-700 mt-1 block">£380.00</span>
        </div>
        <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-xs">
          <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">
            Next Payment Due Date
          </span>
          <span className="text-2xl font-black text-[#0b121b] mt-1 block">15 August 2026</span>
        </div>
      </div>

      {/* Search Bar */}
      <div className="relative">
        <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
        <input
          type="text"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          placeholder="Search payments by ID, vehicle, or date..."
          className="w-full bg-white border border-slate-200 rounded-xl pl-10 pr-4 py-2.5 text-xs text-slate-800 outline-none focus:border-[#8cc63f] shadow-xs"
        />
      </div>

      {/* Payment Table */}
      <div className="bg-white rounded-2xl border border-slate-100 shadow-xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 border-b border-slate-100 text-slate-400 font-extrabold uppercase tracking-wider">
              <tr>
                <th className="px-6 py-3.5">Transaction ID</th>
                <th className="px-6 py-3.5">Date</th>
                <th className="px-6 py-3.5">Description</th>
                <th className="px-6 py-3.5">Payment Method</th>
                <th className="px-6 py-3.5">Amount</th>
                <th className="px-6 py-3.5">Status</th>
                <th className="px-6 py-3.5 text-right">Receipt</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 font-bold text-slate-700">
              {filteredPayments.map((p) => (
                <tr key={p.id} className="hover:bg-slate-50/60 transition-colors">
                  <td className="px-6 py-4 font-black text-[#0b121b]">{p.id}</td>
                  <td className="px-6 py-4 text-slate-500">{p.date}</td>
                  <td className="px-6 py-4 text-[#0b121b]">{p.description}</td>
                  <td className="px-6 py-4 text-slate-500">{p.method}</td>
                  <td className="px-6 py-4 font-black text-[#0b121b]">{p.amount}</td>
                  <td className="px-6 py-4">
                    <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-extrabold border ${p.statusColor}`}>
                      {p.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <button
                      onClick={() => setSelectedReceipt(p)}
                      className="bg-slate-100 hover:bg-slate-200 text-[#0b121b] font-bold px-3 py-1.5 rounded-lg text-xs inline-flex items-center gap-1.5 cursor-pointer transition-colors"
                    >
                      <FileText className="w-3.5 h-3.5 text-slate-600" />
                      <span>Receipt</span>
                    </button>
                  </td>
                </tr>
              ))}
              {filteredPayments.length === 0 && (
                <tr>
                  <td colSpan={7} className="text-center py-8 text-slate-400 font-medium">
                    No payment records found matching your search.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Receipt Modal */}
      {selectedReceipt && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 space-y-6 relative shadow-2xl border border-slate-100">
            <button
              onClick={() => setSelectedReceipt(null)}
              className="absolute top-5 right-5 text-slate-400 hover:text-slate-600 cursor-pointer p-1"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="text-center space-y-1 pb-4 border-b border-slate-100">
              <div className="w-12 h-12 bg-emerald-50 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-2 border border-emerald-200">
                <CheckCircle2 className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-black text-[#0b121b]">Official Payment Receipt</h3>
              <p className="text-slate-400 text-xs">Rent-2-Buy Dealership Services Ltd</p>
            </div>

            <div className="space-y-3 text-xs bg-slate-50 p-4 rounded-xl border border-slate-100 font-semibold">
              <div className="flex justify-between">
                <span className="text-slate-400">Receipt Ref:</span>
                <span className="font-bold text-[#0b121b]">{selectedReceipt.id}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Date Paid:</span>
                <span className="font-bold text-[#0b121b]">{selectedReceipt.date}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Item Description:</span>
                <span className="font-bold text-[#0b121b] text-right max-w-[200px]">{selectedReceipt.description}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Payment Method:</span>
                <span className="font-bold text-[#0b121b]">{selectedReceipt.method}</span>
              </div>
              <div className="pt-2 border-t border-slate-200 flex justify-between text-sm font-black">
                <span className="text-[#0b121b]">Total Amount Paid:</span>
                <span className="text-emerald-700">{selectedReceipt.amount}</span>
              </div>
            </div>

            <div className="flex items-center justify-end gap-2 pt-2">
              <button
                onClick={() => window.print()}
                className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold rounded-xl text-xs flex items-center gap-1.5 cursor-pointer"
              >
                <Printer className="w-4 h-4 text-slate-600" />
                <span>Print</span>
              </button>
              <button
                onClick={() => setSelectedReceipt(null)}
                className="px-5 py-2 bg-[#8cc63f] hover:bg-[#7bb332] text-[#0b121b] font-extrabold rounded-xl text-xs cursor-pointer"
              >
                Done
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
