import React from 'react';
import { Compass, CheckCircle2, Clock, AlertCircle, PhoneCall, Shield, MessageSquare } from 'lucide-react';

export default function TrackApplicationSection({ onSupportClick }) {
  const steps = [
    {
      title: 'Application Submitted',
      description: 'Application details & vehicle choice received by Rent-2-Buy sales team.',
      date: '24 July 2026',
      status: 'completed'
    },
    {
      title: 'Identity & Address Verification',
      description: 'UK Driving license and proof of address verified automatically.',
      date: '25 July 2026',
      status: 'completed'
    },
    {
      title: 'Affordability & Credit Assessment',
      description: 'Underwriters reviewing monthly affordability and income details.',
      date: 'In Progress (Estimated completion: 29 July 2026)',
      status: 'current'
    },
    {
      title: 'Vehicle Inspection & Preparation',
      description: '150-point vehicle mechanical check, servicing, and valet preparation.',
      date: 'Pending',
      status: 'pending'
    },
    {
      title: 'Handover & Key Delivery',
      description: 'Schedule your vehicle pickup at showroom or arrange home delivery.',
      date: 'Pending',
      status: 'pending'
    }
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-4 border-b border-slate-100">
        <div>
          <h2 className="text-2xl font-black text-[#0b121b] tracking-tight">Track Application Progress</h2>
          <p className="text-slate-500 text-sm mt-0.5">
            Real-time status tracking for your Peugeot 5008 application (Ref: #APP-2026-8842).
          </p>
        </div>
        {onSupportClick && (
          <button
            onClick={onSupportClick}
            className="bg-[#0b121b] hover:bg-[#1a283a] text-white font-extrabold px-4 py-2.5 rounded-xl text-xs flex items-center justify-center gap-2 transition-all cursor-pointer shadow-xs shrink-0"
          >
            <MessageSquare className="w-4 h-4 text-[#8cc63f]" />
            <span>Contact Application Agent</span>
          </button>
        )}
      </div>

      {/* Progress Timeline Card */}
      <div className="bg-white rounded-2xl border border-slate-100 shadow-xs p-6 sm:p-8 space-y-8">
        
        {/* Banner Alert */}
        <div className="p-4 bg-amber-50/80 border border-amber-200 rounded-xl text-xs font-bold text-amber-900 flex items-start gap-3">
          <Clock className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
          <div>
            <span className="font-extrabold block text-sm text-amber-900">Application Currently Under Review</span>
            <span className="font-medium text-amber-800">
              Our underwriting team is verifying your affordability documents. You do not need to take any further action at this time.
            </span>
          </div>
        </div>

        {/* Vertical Timeline Steps */}
        <div className="relative pl-6 sm:pl-8 space-y-8 before:absolute before:left-3 sm:before:left-4 before:top-3 before:bottom-3 before:w-0.5 before:bg-slate-200">
          {steps.map((step, idx) => (
            <div key={idx} className="relative flex items-start gap-4">
              {/* Dot Icon */}
              <div
                className={`absolute -left-6 sm:-left-8 top-0.5 w-6 h-6 sm:w-7 sm:h-7 rounded-full flex items-center justify-center text-xs font-bold shadow-xs border-2 ${
                  step.status === 'completed'
                    ? 'bg-emerald-500 text-white border-emerald-500'
                    : step.status === 'current'
                    ? 'bg-[#8cc63f] text-[#0b121b] border-[#8cc63f] animate-pulse'
                    : 'bg-white text-slate-300 border-slate-200'
                }`}
              >
                {step.status === 'completed' ? (
                  <CheckCircle2 className="w-4 h-4" />
                ) : (
                  <span>{idx + 1}</span>
                )}
              </div>

              {/* Text content */}
              <div className="space-y-1">
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="text-base font-black text-[#0b121b]">{step.title}</h3>
                  <span
                    className={`text-[10px] font-extrabold px-2.5 py-0.5 rounded-full ${
                      step.status === 'completed'
                        ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                        : step.status === 'current'
                        ? 'bg-amber-50 text-amber-800 border border-amber-200'
                        : 'bg-slate-100 text-slate-400'
                    }`}
                  >
                    {step.status === 'completed'
                      ? 'Completed'
                      : step.status === 'current'
                      ? 'In Progress'
                      : 'Pending'}
                  </span>
                </div>
                <p className="text-xs text-slate-500 font-medium">{step.description}</p>
                <span className="text-[11px] font-bold text-slate-400 block pt-0.5">{step.date}</span>
              </div>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}
