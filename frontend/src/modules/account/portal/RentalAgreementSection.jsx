import React, { useState } from 'react';
import { FileSignature, Download, ShieldCheck, CheckCircle2, Car, Calendar, DollarSign, Award, Info, X } from 'lucide-react';

export default function RentalAgreementSection() {
  const [agreement] = useState({
    contractNo: 'R2B-AGR-2026-9912',
    vehicleName: 'Peugeot 5008 1.5 BlueHDi Allure Automatic',
    registration: '26-R2B-99',
    vin: 'VF3MCYHZRKS102938',
    startDate: '12 January 2026',
    endDate: '12 January 2029',
    termMonths: 36,
    monthlyPayment: '£380.00',
    depositPaid: '£500.00',
    remainingTerm: '30 Months',
    purchaseOptionFee: '£1.00',
    maintenanceIncluded: true,
    roadTaxIncluded: true
  });

  const [downloadNotice, setDownloadNotice] = useState(null);

  const handleDownload = () => {
    setDownloadNotice('Downloading agreement PDF (R2B-AGR-2026-9912.pdf)...');
    setTimeout(() => setDownloadNotice(null), 3500);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-4 border-b border-slate-100">
        <div>
          <h2 className="text-2xl font-black text-[#0b121b] tracking-tight">Rental Agreement</h2>
          <p className="text-slate-500 text-sm mt-0.5">
            Key details, financial breakdown, and end-of-term purchase option conditions of your Rent-to-Buy contract.
          </p>
        </div>
        <button
          onClick={handleDownload}
          className="bg-[#0b121b] hover:bg-[#1a283a] text-white font-extrabold px-4 py-2.5 rounded-xl text-xs flex items-center justify-center gap-2 transition-all cursor-pointer shadow-xs shrink-0"
        >
          <Download className="w-4 h-4 text-[#8cc63f]" />
          <span>Download Signed Agreement PDF</span>
        </button>
      </div>

      {downloadNotice && (
        <div className="p-4 bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-xl text-xs font-bold flex items-center justify-between">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
            <span>{downloadNotice}</span>
          </div>
          <button onClick={() => setDownloadNotice(null)} className="text-slate-400 hover:text-slate-600 cursor-pointer">
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* Main Contract Card */}
      <div className="bg-white rounded-2xl border border-slate-100 shadow-xs overflow-hidden">
        
        {/* Banner */}
        <div className="bg-[#0b121b] text-white p-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-white/10 rounded-xl text-[#8cc63f]">
              <FileSignature className="w-6 h-6" />
            </div>
            <div>
              <span className="text-xs font-extrabold text-[#8cc63f] tracking-wider block uppercase">
                Agreement Ref: {agreement.contractNo}
              </span>
              <h3 className="text-xl font-black text-white">{agreement.vehicleName}</h3>
            </div>
          </div>
          <div className="flex items-center gap-2 bg-emerald-500/10 border border-emerald-500/30 px-3.5 py-1.5 rounded-xl text-xs font-bold text-emerald-400">
            <ShieldCheck className="w-4 h-4 text-emerald-400" />
            <span>Fully Verified & Active Contract</span>
          </div>
        </div>

        <div className="p-6 sm:p-8 space-y-8">
          
          {/* Section 1: Vehicle & Agreement Info */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-slate-50 p-4 rounded-xl border border-slate-100 space-y-1">
              <span className="text-[11px] font-bold text-slate-400 uppercase block">Vehicle Registration</span>
              <span className="text-base font-black text-[#0b121b]">{agreement.registration}</span>
            </div>

            <div className="bg-slate-50 p-4 rounded-xl border border-slate-100 space-y-1">
              <span className="text-[11px] font-bold text-slate-400 uppercase block">VIN (Chassis Number)</span>
              <span className="text-base font-black text-[#0b121b]">{agreement.vin}</span>
            </div>

            <div className="bg-slate-50 p-4 rounded-xl border border-slate-100 space-y-1">
              <span className="text-[11px] font-bold text-slate-400 uppercase block">Agreement Commencement</span>
              <span className="text-base font-black text-[#0b121b]">{agreement.startDate}</span>
            </div>

            <div className="bg-slate-50 p-4 rounded-xl border border-slate-100 space-y-1">
              <span className="text-[11px] font-bold text-slate-400 uppercase block">Agreement Completion Date</span>
              <span className="text-base font-black text-[#0b121b]">{agreement.endDate}</span>
            </div>
          </div>

          {/* Section 2: Financial Terms */}
          <div>
            <h4 className="text-sm font-extrabold text-[#0b121b] uppercase tracking-wider mb-3">
              Financial Term Summary
            </h4>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs font-bold">
              <div className="bg-slate-50 p-3.5 rounded-xl border border-slate-100">
                <span className="text-slate-400 font-medium block">Monthly Payment</span>
                <span className="text-base font-black text-[#0b121b] mt-0.5 block">{agreement.monthlyPayment}</span>
              </div>
              <div className="bg-slate-50 p-3.5 rounded-xl border border-slate-100">
                <span className="text-slate-400 font-medium block">Deposit Paid</span>
                <span className="text-base font-black text-[#0b121b] mt-0.5 block">{agreement.depositPaid}</span>
              </div>
              <div className="bg-slate-50 p-3.5 rounded-xl border border-slate-100">
                <span className="text-slate-400 font-medium block">Total Contract Duration</span>
                <span className="text-base font-black text-[#0b121b] mt-0.5 block">{agreement.termMonths} Months</span>
              </div>
              <div className="bg-slate-50 p-3.5 rounded-xl border border-slate-100">
                <span className="text-slate-400 font-medium block">Purchase Fee</span>
                <span className="text-base font-black text-emerald-700 mt-0.5 block">{agreement.purchaseOptionFee}</span>
              </div>
            </div>
          </div>

          {/* Section 3: End of Term Purchase Option */}
          <div className="bg-emerald-50/70 border border-emerald-200 p-5 rounded-2xl flex items-start gap-4">
            <div className="p-3 bg-emerald-100 text-emerald-800 rounded-xl shrink-0">
              <Award className="w-6 h-6" />
            </div>
            <div className="space-y-1 text-xs text-emerald-950 font-medium">
              <h5 className="font-extrabold text-sm text-emerald-900">Guaranteed £1.00 Purchase Option</h5>
              <p>
                Under our Rent-to-Buy terms, once all 36 monthly rental payments are successfully made, you hold the guaranteed right to transfer full legal ownership of this vehicle to your name for an option fee of just <strong>£1.00</strong>.
              </p>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}
