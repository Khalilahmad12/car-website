import React, { useState } from 'react';
import { FileText, Calendar, Clock, CheckCircle2, AlertCircle, Eye, X, Car, ShieldCheck } from 'lucide-react';

export default function MyApplicationsSection({ onStartNewApplication }) {
  const [applications] = useState([
    {
      id: 'APP-2026-8842',
      carName: 'Peugeot 5008 1.5 BlueHDi Allure Automatic',
      type: 'MPV',
      submittedDate: '24 July 2026',
      monthlyPayment: '£380 / month',
      deposit: '£500',
      status: 'Under Review',
      statusColor: 'bg-amber-50 text-amber-800 border-amber-200',
      documentsStatus: 'Verified',
      applicantName: 'Simon Burns',
      employment: 'Full-Time Employed (Software Engineer)',
      monthlyIncome: '£3,400',
      licenseNo: 'BURNS804129S99',
      image: 'https://rent2-buy-images.vercel.app/cards%20(2).png'
    },
    {
      id: 'APP-2026-4109',
      carName: 'Nissan Qashqai 1.3 Dig-T N-Connecta',
      type: 'SUV',
      submittedDate: '10 January 2026',
      monthlyPayment: '£320 / month',
      deposit: '£400',
      status: 'Approved',
      statusColor: 'bg-emerald-50 text-emerald-800 border-emerald-200',
      documentsStatus: 'Complete',
      applicantName: 'Simon Burns',
      employment: 'Full-Time Employed (Software Engineer)',
      monthlyIncome: '£3,400',
      licenseNo: 'BURNS804129S99',
      image: 'https://rent2-buy-images.vercel.app/cards%20(1).png'
    }
  ]);

  const [selectedApp, setSelectedApp] = useState(null);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-4 border-b border-slate-100">
        <div>
          <h2 className="text-2xl font-black text-[#0b121b] tracking-tight">My Applications</h2>
          <p className="text-slate-500 text-sm mt-0.5">
            Track and review all your Rent-to-Buy vehicle applications and approval statuses.
          </p>
        </div>
        {onStartNewApplication && (
          <button
            onClick={onStartNewApplication}
            className="bg-[#8cc63f] hover:bg-[#7bb332] text-[#0b121b] font-bold px-4 py-2.5 rounded-xl text-xs flex items-center justify-center gap-2 transition-all cursor-pointer shadow-xs"
          >
            <Car className="w-4 h-4" />
            <span>Apply for Another Vehicle</span>
          </button>
        )}
      </div>

      {/* Applications List */}
      <div className="space-y-4">
        {applications.map((app) => (
          <div
            key={app.id}
            className="bg-white rounded-2xl border border-slate-100 p-5 sm:p-6 shadow-xs hover:shadow-md transition-shadow flex flex-col md:flex-row md:items-center justify-between gap-6"
          >
            <div className="flex items-start gap-4">
              <img
                src={app.image}
                alt={app.carName}
                className="w-24 h-20 rounded-xl object-cover bg-slate-100 shrink-0 border border-slate-100"
              />
              <div className="space-y-1.5">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-xs font-black text-[#0b121b] bg-slate-100 px-2.5 py-0.5 rounded-md">
                    {app.id}
                  </span>
                  <span
                    className={`text-[11px] font-extrabold px-3 py-0.5 rounded-full border ${app.statusColor}`}
                  >
                    {app.status}
                  </span>
                </div>
                <h3 className="text-lg font-black text-[#0b121b] tracking-tight">{app.carName}</h3>
                <div className="flex flex-wrap items-center gap-4 text-xs font-medium text-slate-500">
                  <span className="flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5 text-slate-400" />
                    Submitted: {app.submittedDate}
                  </span>
                  <span className="flex items-center gap-1 font-bold text-[#0b121b]">
                    {app.monthlyPayment}
                  </span>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-3 pt-4 md:pt-0 border-t md:border-t-0 border-slate-100">
              <button
                onClick={() => setSelectedApp(app)}
                className="w-full md:w-auto bg-slate-100 hover:bg-slate-200 text-[#0b121b] font-bold px-4 py-2.5 rounded-xl text-xs flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                <Eye className="w-4 h-4 text-slate-600" />
                <span>View Details</span>
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Application Detail Modal */}
      {selectedApp && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-lg w-full p-6 space-y-6 relative shadow-2xl border border-slate-100 max-h-[90vh] overflow-y-auto">
            <button
              onClick={() => setSelectedApp(null)}
              className="absolute top-5 right-5 text-slate-400 hover:text-slate-600 cursor-pointer p-1"
            >
              <X className="w-5 h-5" />
            </button>

            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className="text-xs font-bold text-slate-400">{selectedApp.id}</span>
                <span className={`text-[11px] font-extrabold px-2.5 py-0.5 rounded-full border ${selectedApp.statusColor}`}>
                  {selectedApp.status}
                </span>
              </div>
              <h3 className="text-xl font-black text-[#0b121b] tracking-tight">{selectedApp.carName}</h3>
            </div>

            <div className="space-y-4 text-xs">
              <div className="bg-slate-50 p-4 rounded-xl space-y-2 border border-slate-100">
                <h4 className="font-extrabold text-[#0b121b] uppercase tracking-wider text-[11px]">Financial Terms</h4>
                <div className="grid grid-cols-2 gap-2 text-slate-700">
                  <div>
                    <span className="text-slate-400 block font-medium">Monthly Rental:</span>
                    <span className="font-bold text-[#0b121b]">{selectedApp.monthlyPayment}</span>
                  </div>
                  <div>
                    <span className="text-slate-400 block font-medium">Initial Deposit:</span>
                    <span className="font-bold text-[#0b121b]">{selectedApp.deposit}</span>
                  </div>
                </div>
              </div>

              <div className="bg-slate-50 p-4 rounded-xl space-y-2 border border-slate-100">
                <h4 className="font-extrabold text-[#0b121b] uppercase tracking-wider text-[11px]">Applicant Overview</h4>
                <div className="grid grid-cols-2 gap-2 text-slate-700">
                  <div>
                    <span className="text-slate-400 block font-medium">Name:</span>
                    <span className="font-bold text-[#0b121b]">{selectedApp.applicantName}</span>
                  </div>
                  <div>
                    <span className="text-slate-400 block font-medium">Employment:</span>
                    <span className="font-bold text-[#0b121b]">{selectedApp.employment}</span>
                  </div>
                  <div>
                    <span className="text-slate-400 block font-medium">Monthly Income:</span>
                    <span className="font-bold text-[#0b121b]">{selectedApp.monthlyIncome}</span>
                  </div>
                  <div>
                    <span className="text-slate-400 block font-medium">Documents Verification:</span>
                    <span className="font-bold text-emerald-700 flex items-center gap-1">
                      <ShieldCheck className="w-3.5 h-3.5" />
                      {selectedApp.documentsStatus}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex justify-end pt-2">
              <button
                onClick={() => setSelectedApp(null)}
                className="px-5 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold rounded-xl text-xs cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
