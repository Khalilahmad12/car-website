import React from 'react';
import { X, Trash2, FileText, Clock } from 'lucide-react';

export default function MyEnquiriesList({ enquiries, onClose, onDelete }) {
  return (
    <div className="fixed inset-y-0 right-0 z-50 w-full max-w-md bg-white shadow-2xl border-l border-slate-100 flex flex-col animate-in slide-in-from-right duration-200">
      
      <div className="p-6 border-b border-slate-100 flex justify-between items-center bg-slate-50">
        <div>
          <h3 className="text-lg font-black font-display text-slate-800">My Saved Enquiries</h3>
          <p className="text-xs text-slate-500">Track and manage your configured lease proposals.</p>
        </div>
        <button
          onClick={onClose}
          className="p-2 hover:bg-slate-150 rounded-full transition-colors text-slate-500 hover:text-slate-800 cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto p-6 space-y-4">
        {enquiries.length > 0 ? (
          enquiries.map((enq) => (
            <div 
              key={enq.id}
              id={`enq-item-${enq.id}`}
              className="bg-white rounded-2xl border border-slate-100 shadow-sm p-5 space-y-3 relative group hover:border-[#54c305]/50 transition-colors"
            >
              <button
                onClick={() => onDelete(enq.id)}
                className="absolute top-4 right-4 text-slate-400 hover:text-rose-500 p-1.5 rounded-lg hover:bg-rose-50 transition-colors cursor-pointer"
                title="Remove Enquiry"
              >
                <Trash2 className="w-4 h-4" />
              </button>

              <div className="space-y-1">
                <span className="text-[10px] font-bold text-[#54c305] bg-[#54c305]/10 px-2 py-0.5 rounded-md uppercase">
                  {enq.status}
                </span>
                <h4 className="text-sm font-extrabold text-slate-800 pr-8">{enq.carName}</h4>
              </div>

              <div className="grid grid-cols-2 gap-2 text-[11px] text-slate-500 border-t border-b border-slate-50 py-2.5 my-2">
                <div>
                  <span className="text-slate-400">Term:</span> <strong className="text-slate-700">{enq.term} Months</strong>
                </div>
                <div>
                  <span className="text-slate-400">Mileage:</span> <strong className="text-slate-700">{enq.mileage.toLocaleString()} mi</strong>
                </div>
                <div>
                  <span className="text-slate-400">Upfront:</span> <strong className="text-slate-700">{enq.initialPayment} Months</strong>
                </div>
                <div>
                  <span className="text-slate-400">Proposed:</span> <strong className="text-slate-800 font-bold">£{enq.monthlyPrice}/mo</strong>
                </div>
              </div>

              <div className="flex items-center gap-1.5 text-[10px] text-slate-400">
                <Clock className="w-3.5 h-3.5 text-[#54c305]" />
                <span>Submitted: {new Date(enq.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
              </div>
            </div>
          ))
        ) : (
          <div className="text-center py-20 space-y-4">
            <div className="bg-slate-50 text-slate-400 p-4 rounded-full w-14 h-14 flex items-center justify-center mx-auto border border-slate-100">
              <FileText className="w-7 h-7" />
            </div>
            <div className="space-y-1">
              <p className="text-xs font-bold text-slate-700">No active enquiries</p>
              <p className="text-[11px] text-slate-400 max-w-[200px] mx-auto">
                Select any car currently available and click 'Enquire' to start your quotation!
              </p>
            </div>
          </div>
        )}
      </div>

      <div className="p-6 border-t border-slate-100 bg-slate-50 space-y-4">
        <div className="flex justify-between text-xs text-slate-600 font-bold">
          <span>Total Requests:</span>
          <span>{enquiries.length} car{enquiries.length !== 1 ? 's' : ''}</span>
        </div>
        {enquiries.length > 0 && (
          <div className="bg-[#54c305]/10 text-[#449e04] p-3.5 rounded-xl border border-[#54c305]/20 text-[11px] leading-relaxed">
            <strong>What's Next?</strong> Our financial advisors will contact you at your submitted email or phone number in less than 2 hours with formal credit approval terms.
          </div>
        )}
        <button
          onClick={onClose}
          className="w-full bg-slate-800 hover:bg-slate-900 text-white font-bold text-xs uppercase tracking-wider py-3.5 rounded-xl transition-all cursor-pointer text-center"
        >
          Return to Browsing
        </button>
      </div>

    </div>
  );
}
