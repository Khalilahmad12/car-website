import React, { useState, useMemo } from 'react';
import { X, Mail, Phone, User, CheckCircle } from 'lucide-react';

export default function EnquiryModal({ car, onClose, onSubmit }) {
  const [term, setTerm] = useState(36);
  const [mileage, setMileage] = useState(10000);
  const [initialPayment, setInitialPayment] = useState(6);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');
  const [isSuccess, setIsSuccess] = useState(false);

  const adjustedPrice = useMemo(() => {
    if (!car) return 0;
    let base = car.price;

    if (term === 24) base *= 1.1;
    if (term === 48) base *= 0.95;

    if (mileage === 8000) base *= 0.97;
    if (mileage === 12000) base *= 1.04;
    if (mileage === 15000) base *= 1.09;

    if (initialPayment === 1) base *= 1.12;
    if (initialPayment === 3) base *= 1.06;
    if (initialPayment === 9) base *= 0.94;

    return Math.round(base);
  }, [car, term, mileage, initialPayment]);

  if (!car) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name || !email || !phone) return;

    onSubmit({
      carId: car.id,
      carName: `${car.make} ${car.model}`,
      monthlyPrice: adjustedPrice,
      term,
      mileage,
      initialPayment,
      fullName: name,
      email,
      phone,
      message
    });

    setIsSuccess(true);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4">
      <div 
        id="enquiry-modal-content"
        className="bg-white rounded-3xl max-w-4xl w-full shadow-2xl border border-slate-100 overflow-hidden flex flex-col md:flex-row relative animate-in fade-in zoom-in-95 duration-200"
      >
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 bg-slate-100 hover:bg-slate-200 text-slate-500 hover:text-slate-800 p-2 rounded-full transition-colors z-20 cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {isSuccess ? (
          <div className="p-10 text-center w-full space-y-6 flex flex-col items-center justify-center min-h-[400px]">
            <div className="bg-[#54c305]/10 text-[#54c305] p-5 rounded-full border-4 border-[#54c305]/20">
              <CheckCircle className="w-12 h-12" />
            </div>
            <div className="space-y-2 max-w-md">
              <h3 className="text-2xl font-black font-display text-[#1f3e78]">Enquiry Submitted!</h3>
              <p className="text-sm text-slate-500">
                Thank you for your enquiry on the <strong>{car.make} {car.model}</strong>. One of our leasing consultants will calculate your custom deal and contact you shortly.
              </p>
            </div>
            <button
              onClick={onClose}
              className="bg-[#1f3e78] hover:bg-[#54c305] text-white text-xs font-bold uppercase tracking-wider py-3.5 px-8 rounded-xl transition-all shadow-md cursor-pointer"
            >
              Close Configurator
            </button>
          </div>
        ) : (
          <>
            <div className="w-full md:w-1/2 bg-slate-50 p-6 sm:p-8 border-b md:border-b-0 md:border-r border-slate-100 overflow-y-auto max-h-[90vh] md:max-h-none">
              <div className="space-y-6">
                <div>
                  <span className="text-xs font-bold text-[#54c305] uppercase tracking-widest">{car.type}</span>
                  <h3 className="text-xl font-black font-display text-[#1f3e78]">
                    {car.make} <span className="text-slate-500 font-normal">{car.model}</span>
                  </h3>
                </div>

                <img 
                  src={car.image} 
                  alt={car.model}
                  className="w-full h-44 object-cover rounded-2xl border border-slate-200 shadow-sm"
                  referrerPolicy="no-referrer"
                />

                <div className="space-y-5 pt-2">
                  <h4 className="text-xs font-extrabold text-slate-700 uppercase tracking-wider">Configure your deal</h4>

                  <div className="space-y-2">
                    <label className="text-xs text-slate-500 font-medium">Contract Term</label>
                    <div className="grid grid-cols-3 gap-2">
                      {[24, 36, 48].map((t) => (
                        <button
                          key={t}
                          type="button"
                          onClick={() => setTerm(t)}
                          className={`py-2 text-xs font-bold rounded-lg border transition-all cursor-pointer ${
                            term === t
                              ? 'bg-[#54c305] text-white border-[#54c305] shadow-sm'
                              : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-100'
                          }`}
                        >
                          {t} Months
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-xs text-slate-500 font-medium">Annual Mileage</label>
                    <div className="grid grid-cols-4 gap-2">
                      {[8000, 10000, 12000, 15000].map((m) => (
                        <button
                          key={m}
                          type="button"
                          onClick={() => setMileage(m)}
                          className={`py-2 text-[10px] font-bold rounded-lg border transition-all cursor-pointer ${
                            mileage === m
                              ? 'bg-[#54c305] text-white border-[#54c305] shadow-sm'
                              : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-100'
                          }`}
                        >
                          {m.toLocaleString()}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-xs text-slate-500 font-medium">Initial Rental Upfront</label>
                    <div className="grid grid-cols-4 gap-2">
                      {[1, 3, 6, 9].map((p) => (
                        <button
                          key={p}
                          type="button"
                          onClick={() => setInitialPayment(p)}
                          className={`py-2 text-xs font-bold rounded-lg border transition-all cursor-pointer ${
                            initialPayment === p
                              ? 'bg-[#54c305] text-white border-[#54c305] shadow-sm'
                              : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-100'
                          }`}
                        >
                          {p} Month{p > 1 ? 's' : ''}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="bg-[#54c305]/5 rounded-2xl border border-[#54c305]/10 p-4 flex justify-between items-center mt-4">
                  <div className="space-y-0.5">
                    <span className="text-[10px] font-bold text-[#54c305] uppercase tracking-wider">Dynamic Estimate</span>
                    <p className="text-[10px] text-slate-500">Calculated on {initialPayment} months upfront</p>
                  </div>
                  <div className="text-right">
                    <span className="text-2xl font-black font-display text-[#54c305]">£{adjustedPrice}</span>
                    <span className="text-[10px] text-slate-500 block">/ per week</span>
                  </div>
                </div>

              </div>
            </div>

            <form onSubmit={handleSubmit} className="w-full md:w-1/2 p-6 sm:p-8 space-y-5 flex flex-col justify-center">
              <div>
                <h3 className="text-lg font-black font-display text-slate-800">Your Contact Details</h3>
                <p className="text-xs text-slate-400">Complete this secure form to finalize your bespoke proposal.</p>
              </div>

              <div className="space-y-4">
                <div className="space-y-1.5">
                  <label htmlFor="enquiry-name" className="text-xs font-bold text-slate-600 uppercase">Full Name *</label>
                  <div className="relative">
                    <User className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4.5 h-4.5 text-slate-400" />
                    <input 
                      id="enquiry-name"
                      type="text" 
                      required
                      placeholder="e.g. Ayesha Khan"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 text-slate-800 text-sm focus:outline-none focus:border-[#54c305] focus:ring-1 focus:ring-[#54c305] bg-slate-50/50"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="enquiry-email" className="text-xs font-bold text-slate-600 uppercase">Email Address *</label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4.5 h-4.5 text-slate-400" />
                    <input 
                      id="enquiry-email"
                      type="email" 
                      required
                      placeholder="e.g. ayesha@example.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 text-slate-800 text-sm focus:outline-none focus:border-[#54c305] focus:ring-1 focus:ring-[#54c305] bg-slate-50/50"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="enquiry-phone" className="text-xs font-bold text-slate-600 uppercase">Phone Number *</label>
                  <div className="relative">
                    <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4.5 h-4.5 text-slate-400" />
                    <input 
                      id="enquiry-phone"
                      type="tel" 
                      required
                      placeholder="e.g. +44 7123 456789"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 text-slate-800 text-sm focus:outline-none focus:border-[#54c305] focus:ring-1 focus:ring-[#54c305] bg-slate-50/50"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="enquiry-msg" className="text-xs font-bold text-slate-600 uppercase">Special Requirements</label>
                  <textarea 
                    id="enquiry-msg"
                    rows={3}
                    placeholder="e.g. Preferred exterior color, additional accessories..."
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-slate-800 text-sm focus:outline-none focus:border-[#54c305] focus:ring-1 focus:ring-[#54c305] bg-slate-50/50 resize-none"
                  />
                </div>
              </div>

              <button
                id="submit-enquiry-form-btn"
                type="submit"
                className="w-full bg-[#54c305] hover:bg-[#449e04] text-white font-extrabold text-sm py-3.5 rounded-xl transition-all shadow-md hover:shadow-[#54c305]/25 cursor-pointer text-center"
              >
                Submit Enquiry on {car.make}
              </button>
            </form>
          </>
        )}

      </div>
    </div>
  );
}
