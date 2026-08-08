import React, { useState } from 'react';
import { Car, Calendar, DollarSign, ShieldCheck, CheckCircle2, ChevronRight, FileText, AlertCircle, Wrench } from 'lucide-react';

export default function MyVehiclesSection({ onViewAgreement }) {
  const [vehicles] = useState([
    {
      id: 'VEH-9921',
      model: 'Peugeot 5008 1.5 BlueHDi Allure Automatic',
      reg: '26-R2B-99',
      type: '7 Seater MPV',
      monthlyPayment: '£380.00',
      remainingBalance: '£11,400.00',
      totalTerm: '36 Months',
      monthsPaid: '6 Months',
      monthsRemaining: '30 Months',
      contractStatus: 'Active',
      nextPaymentDate: '15 August 2026',
      mileageLimit: '12,000 miles / year',
      currentMileage: '8,420 miles',
      image: 'https://rent2-buy-images.vercel.app/cards%20(2).png'
    }
  ]);

  const [toastMsg, setToastMsg] = useState(null);

  const handleMaintenanceRequest = () => {
    setToastMsg('Maintenance request submitted! Our service team will contact you shortly.');
    setTimeout(() => setToastMsg(null), 4000);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-4 border-b border-slate-100">
        <div>
          <h2 className="text-2xl font-black text-[#0b121b] tracking-tight">My Vehicles</h2>
          <p className="text-slate-500 text-sm mt-0.5">
            Manage your active Rent-to-Buy vehicles, track remaining contract terms and monthly payments.
          </p>
        </div>
      </div>

      {toastMsg && (
        <div className="p-4 bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-xl text-xs font-bold flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
          <span>{toastMsg}</span>
        </div>
      )}

      {/* Vehicles Grid */}
      <div className="space-y-6">
        {vehicles.map((v) => (
          <div
            key={v.id}
            className="bg-white rounded-2xl border border-slate-100 shadow-xs overflow-hidden"
          >
            {/* Top Banner */}
            <div className="p-6 bg-slate-900 text-white flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                <div className="p-3 bg-white/10 rounded-xl border border-white/10 text-[#8cc63f]">
                  <Car className="w-6 h-6" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-extrabold text-[#8cc63f] bg-emerald-500/20 px-2.5 py-0.5 rounded-full border border-[#8cc63f]/30">
                      Registration: {v.reg}
                    </span>
                    <span className="text-xs text-slate-400 font-bold">{v.type}</span>
                  </div>
                  <h3 className="text-xl font-black text-white mt-0.5">{v.model}</h3>
                </div>
              </div>

              <div className="flex items-center gap-2 bg-emerald-500/10 border border-emerald-500/30 px-3 py-1.5 rounded-xl text-xs font-bold text-emerald-400">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                <span>Contract Status: {v.contractStatus}</span>
              </div>
            </div>

            {/* Vehicle Details */}
            <div className="p-6 grid grid-cols-1 md:grid-cols-3 gap-6">
              
              {/* Image & Main stats */}
              <div className="space-y-4">
                <img
                  src={v.image}
                  alt={v.model}
                  className="w-full h-40 rounded-xl object-cover border border-slate-100 bg-slate-50"
                />
                <div className="bg-slate-50 p-3.5 rounded-xl border border-slate-100 text-xs font-medium space-y-1">
                  <div className="flex justify-between text-slate-500">
                    <span>Annual Mileage Limit:</span>
                    <span className="font-bold text-[#0b121b]">{v.mileageLimit}</span>
                  </div>
                  <div className="flex justify-between text-slate-500">
                    <span>Recorded Odometer:</span>
                    <span className="font-bold text-[#0b121b]">{v.currentMileage}</span>
                  </div>
                </div>
              </div>

              {/* Financial Progress */}
              <div className="space-y-4 md:col-span-2">
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  
                  <div className="bg-slate-50 p-3.5 rounded-xl border border-slate-100">
                    <span className="text-[11px] font-bold text-slate-400 uppercase block">Monthly Payment</span>
                    <span className="text-lg font-black text-[#0b121b]">{v.monthlyPayment}</span>
                  </div>

                  <div className="bg-slate-50 p-3.5 rounded-xl border border-slate-100">
                    <span className="text-[11px] font-bold text-slate-400 uppercase block">Remaining Balance</span>
                    <span className="text-lg font-black text-[#0b121b]">{v.remainingBalance}</span>
                  </div>

                  <div className="bg-slate-50 p-3.5 rounded-xl border border-slate-100 col-span-2 sm:col-span-1">
                    <span className="text-[11px] font-bold text-slate-400 uppercase block">Next Payment Due</span>
                    <span className="text-sm font-black text-emerald-700">{v.nextPaymentDate}</span>
                  </div>

                </div>

                {/* Term progress bar */}
                <div className="bg-slate-50 p-4 rounded-xl border border-slate-100 space-y-2">
                  <div className="flex justify-between text-xs font-bold text-[#0b121b]">
                    <span>Agreement Term Progress</span>
                    <span>{v.monthsPaid} paid of {v.totalTerm}</span>
                  </div>
                  <div className="w-full bg-slate-200 h-2.5 rounded-full overflow-hidden">
                    <div className="bg-[#8cc63f] h-full rounded-full" style={{ width: '16.6%' }}></div>
                  </div>
                  <p className="text-[11px] font-medium text-slate-400">
                    {v.monthsRemaining} remaining until guaranteed purchase option (£1.00 transfer).
                  </p>
                </div>

                {/* Actions */}
                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <button
                    onClick={onViewAgreement}
                    className="bg-[#0b121b] hover:bg-[#1a283a] text-white font-extrabold px-4 py-2.5 rounded-xl text-xs flex items-center gap-2 transition-colors cursor-pointer"
                  >
                    <FileText className="w-4 h-4 text-[#8cc63f]" />
                    <span>View Rental Agreement</span>
                  </button>

                  <button
                    onClick={handleMaintenanceRequest}
                    className="bg-slate-100 hover:bg-slate-200 text-slate-800 font-extrabold px-4 py-2.5 rounded-xl text-xs flex items-center gap-2 transition-colors cursor-pointer"
                  >
                    <Wrench className="w-4 h-4 text-slate-600" />
                    <span>Book Service / Maintenance</span>
                  </button>
                </div>

              </div>

            </div>

          </div>
        ))}
      </div>
    </div>
  );
}
