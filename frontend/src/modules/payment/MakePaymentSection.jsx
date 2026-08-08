import React, { useState } from 'react';
import { Calendar, Eye, EyeOff, CheckCircle2, ArrowLeft } from 'lucide-react';

export default function MakePaymentSection({ onBack }) {
  const [viewState, setViewState] = useState('select'); // 'select' | 'cardForm' | 'appInfo' | 'transferInfo' | 'success'
  const [cardType, setCardType] = useState('visa');
  const [cardHolderName, setCardHolderName] = useState('');
  const [cardNumber, setCardNumber] = useState('');
  const [expiryDate, setExpiryDate] = useState('');
  const [cvv, setCvv] = useState('');
  const [showCvv, setShowCvv] = useState(false);

  const handleSubmitCard = (e) => {
    e.preventDefault();
    setViewState('success');
  };

  return (
    <div id="payment-page" className="bg-white min-h-screen flex flex-col font-sans select-none text-[#1e293b]">
      
      {/* Top Green Hero Banner */}
      <div 
        className="w-full pt-28 sm:pt-32 md:pt-36 pb-10 sm:pb-14 bg-[#82c638] bg-cover bg-center bg-no-repeat shadow-xs"
        style={{ backgroundImage: "url('https://rent2-buy-images.vercel.app/section-bg%20(1).png')" }}
      >
        <div className="max-w-7xl mx-auto px-6 sm:px-10 text-left">
          <h1 className="text-3xl sm:text-4xl md:text-[52px] font-black text-black tracking-tight leading-tight">
            {viewState === 'cardForm' || viewState === 'success' ? 'Pay by credit card' : 'Make a payment'}
          </h1>
        </div>
      </div>

      {/* Main Content Area */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-6 sm:px-10 py-10 md:py-14 bg-white">
        
        {viewState === 'success' ? (
          <div className="py-6 sm:py-10 max-w-lg mx-auto w-full text-center">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#213a69] text-center tracking-tight leading-tight">
              Payment successful!
            </h2>
            <p className="mt-4 sm:mt-6 text-[#213a69] text-sm sm:text-base font-normal text-center mb-10 max-w-md mx-auto leading-relaxed">
              Your payment has been successfully processed. You will receive a confirmation email shortly.
            </p>

            {/* Receipt Summary Card */}
            <div className="bg-[#f6f4ff] border border-[#e0dcfe] rounded-2xl p-6 sm:p-7 shadow-2xs space-y-4 text-xs sm:text-sm text-[#213a69] font-medium max-w-md mx-auto">
              <div className="flex justify-between items-center">
                <span className="text-[#213a69] font-normal">Amount</span>
                <span className="font-bold text-[#213a69]">£238.88</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-[#213a69] font-normal">Transaction ID</span>
                <span className="font-bold text-[#213a69]">R2B-88801888</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-[#213a69] font-normal">Payment method</span>
                <span className="font-bold text-[#213a69]">****7088</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-[#213a69] font-normal">Date</span>
                <span className="font-bold text-[#213a69]">Jun 21, 2026</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-[#213a69] font-normal">Merchant</span>
                <span className="font-bold text-[#213a69]">Rent2buy</span>
              </div>
            </div>

            {/* Stacked Receipt Badges */}
            <div className="mt-6 space-y-3 max-w-md mx-auto">
              <div className="w-full bg-[#f6f4ff] border border-[#e0dcfe] text-[#213a69] text-xs sm:text-sm font-medium py-2.5 px-6 rounded-full text-center">
                Receipt sent to Sburns@hotmail.com
              </div>
              <div className="w-full bg-[#f6f4ff] border border-[#e0dcfe] text-[#213a69] text-xs sm:text-sm font-medium py-2.5 px-6 rounded-full text-center">
                Receipt sent to Sburns@hotmail.com
              </div>
            </div>
          </div>
        ) : viewState === 'cardForm' ? (
          
          <div className="max-w-md mx-auto">
            <div className="text-center mb-8">
              <h2 className="text-2xl sm:text-3xl font-bold text-[#213a69] tracking-tight mb-2">
                Check out
              </h2>
              <p className="text-[#213a69] text-xs sm:text-sm font-medium leading-relaxed max-w-xs mx-auto">
                Complete your purchase by providing us with your payment details
              </p>
            </div>

            <form onSubmit={handleSubmitCard} className="space-y-5 text-left">
              <div>
                <label className="block text-xs font-medium text-[#213a69] mb-1.5">
                  Card type
                </label>
                <div className="grid grid-cols-3 gap-3">
                  <button
                    type="button"
                    onClick={() => setCardType('visa')}
                    className={`border rounded-lg py-2 px-3 flex items-center justify-center transition-all cursor-pointer bg-white ${
                      cardType === 'visa'
                        ? 'border-[#213a69] ring-2 ring-[#213a69]/20 shadow-2xs'
                        : 'border-slate-300 hover:border-slate-400'
                    }`}
                  >
                    <svg className="h-5 w-auto" viewBox="0 0 100 32" fill="none">
                      <path d="M38.86 1.83L25.43 30.12h-8.81L3.38 5.43c-.47-.21-1.22-.44-2.25-.66L0 4.34v-.88h14.54c1.9 0 3.32.4 3.91 2.22l3.66 17.51L30.18 3.46h8.68zM57.65 21.05c.07-5.32-7.58-5.61-7.51-7.98.02-.72.74-1.48 2.33-1.68.79-.1 2.97-.18 5.45.92l.97-4.38c-1.33-.47-3.05-.82-5.18-.82-5.48 0-9.33 2.82-9.36 6.83-.05 3.01 2.76 4.69 4.87 5.68 2.16 1.02 2.89 1.68 2.88 2.59-.02 1.39-1.72 2.03-3.32 2.05-2.79.04-4.41-.41-6.76-1.43l-.95 4.31c1.23.55 3.51 1.02 5.86 1.04 5.85 0 9.66-2.8 9.72-7.13zM74.56 30.12h7.68l-6.7-26.66h-7.07c-1.57 0-2.88.89-3.41 2.18l-12.05 24.48h8.86l1.77-4.73h10.82l.1 4.73zm-9.35-10.96l4.48-11.96 2.57 11.96h-7.05zM98.8 3.46l-6.84 26.66h-8.31l6.84-26.66h8.31z" fill="#1A1F71"/>
                    </svg>
                  </button>

                  <button
                    type="button"
                    onClick={() => setCardType('mastercard')}
                    className={`border rounded-lg py-2 px-3 flex items-center justify-center transition-all cursor-pointer bg-white ${
                      cardType === 'mastercard'
                        ? 'border-[#213a69] ring-2 ring-[#213a69]/20 shadow-2xs'
                        : 'border-slate-300 hover:border-slate-400'
                    }`}
                  >
                    <svg className="h-5 w-auto" viewBox="0 0 50 32" fill="none">
                      <circle cx="18" cy="16" r="14" fill="#EB001B"/>
                      <circle cx="32" cy="16" r="14" fill="#F79E1B"/>
                      <path d="M25 5.2a13.9 13.9 0 010 21.6 13.9 13.9 0 010-21.6z" fill="#FF5F00"/>
                    </svg>
                  </button>

                  <button
                    type="button"
                    onClick={() => setCardType('verve')}
                    className={`border rounded-lg py-2 px-3 flex items-center justify-center transition-all cursor-pointer bg-white ${
                      cardType === 'verve'
                        ? 'border-[#213a69] ring-2 ring-[#213a69]/20 shadow-2xs'
                        : 'border-slate-300 hover:border-slate-400'
                    }`}
                  >
                    <span className="font-extrabold italic text-sm text-[#e31837] tracking-tight">
                      Verve
                    </span>
                  </button>
                </div>
              </div>

              <div>
                <label className="text-xs font-medium text-[#213a69] mb-1 block">
                  Card holder name
                </label>
                <input
                  type="text"
                  value={cardHolderName}
                  onChange={(e) => setCardHolderName(e.target.value)}
                  className="w-full border border-slate-300 rounded-lg h-10 px-3 text-slate-800 text-sm bg-white focus:outline-none focus:border-[#213a69]"
                  required
                />
              </div>

              <div>
                <label className="text-xs font-medium text-[#213a69] mb-1 block">
                  Card number
                </label>
                <input
                  type="text"
                  maxLength={19}
                  value={cardNumber}
                  onChange={(e) => setCardNumber(e.target.value.replace(/[^\d\s]/g, ''))}
                  className="w-full border border-slate-300 rounded-lg h-10 px-3 text-slate-800 text-sm bg-white focus:outline-none focus:border-[#213a69]"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-medium text-[#213a69] mb-1 block">
                    Expiration date
                  </label>
                  <div className="relative">
                    <input
                      type="text"
                      maxLength={5}
                      value={expiryDate}
                      onChange={(e) => setExpiryDate(e.target.value)}
                      className="w-full border border-slate-300 rounded-lg h-10 pl-3 pr-9 text-slate-800 text-sm bg-white focus:outline-none focus:border-[#213a69]"
                      required
                    />
                    <Calendar className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
                  </div>
                </div>

                <div>
                  <label className="text-xs font-medium text-[#213a69] mb-1 block">
                    CVV code
                  </label>
                  <div className="relative">
                    <input
                      type={showCvv ? "text" : "password"}
                      maxLength={4}
                      value={cvv}
                      onChange={(e) => setCvv(e.target.value.replace(/\D/g, ''))}
                      className="w-full border border-slate-300 rounded-lg h-10 pl-3 pr-9 text-slate-800 text-sm bg-white focus:outline-none focus:border-[#213a69]"
                      required
                    />
                    <button
                      type="button"
                      onClick={() => setShowCvv(!showCvv)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 cursor-pointer"
                    >
                      {showCvv ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </div>
              </div>

              <div className="pt-2 text-center">
                <p className="text-[11px] sm:text-xs text-[#213a69] font-medium leading-normal max-w-xs mx-auto">
                  By continuing, you agree to our Terms of Service and Privacy Policy
                </p>
              </div>

              <div className="flex justify-center pt-2">
                <button
                  type="submit"
                  className="bg-[#83c639] hover:bg-[#72b02f] text-white font-extrabold text-base sm:text-lg px-12 py-3 rounded-full shadow-md transition-all cursor-pointer min-w-[260px] text-center"
                >
                  Make payment
                </button>
              </div>
            </form>
          </div>

        ) : (

          <div>
            <h2 className="text-2xl sm:text-[28px] font-bold text-[#1f3f79] tracking-tight mb-8 text-left">
              Please chose your payment method
            </h2>

            {/* 3 Payment Method Cards Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-10 text-left">
              
              {/* Card 1: Debt/bank card */}
              <div className="border-2 border-slate-400 rounded-2xl p-7 sm:p-8 md:p-9 flex flex-col justify-between bg-white shadow-md hover:shadow-lg transition-all min-h-[380px]">
                <div>
                  <h3 className="text-xl sm:text-[22px] font-bold text-[#1f3f79] mb-6 sm:mb-8">
                    Debt/bank card
                  </h3>
                  <p className="text-[#1f3f79] text-xs sm:text-[13px] leading-relaxed mb-6 font-normal">
                    Pay quickly and securely using your debit or bank card. We accept all major cards for your convenience. Rest assured that your payment information is protected with advanced encryption technologies.
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => setViewState('cardForm')}
                  className="w-full bg-[#1f3f79] hover:bg-[#152e59] text-white font-semibold text-base py-3 px-4 rounded-full transition-all cursor-pointer shadow-2xs text-center"
                >
                  Make payment
                </button>
              </div>

              {/* Card 2: Banking app */}
              <div className="border-2 border-slate-400 rounded-2xl p-7 sm:p-8 md:p-9 flex flex-col justify-between bg-white shadow-md hover:shadow-lg transition-all min-h-[380px]">
                <div>
                  <h3 className="text-xl sm:text-[22px] font-bold text-[#1f3f79] mb-6 sm:mb-8">
                    Banking app
                  </h3>
                  <p className="text-[#1f3f79] text-xs sm:text-[13px] leading-relaxed mb-6 font-normal">
                    Effortlessly make your payments using our trusted banking app. Enjoy a seamless, secure, and quick transaction experience directly from your mobile device.Effortlessly make your payments using our trusted banking app. Enjoy a seamless, secure, and quick transaction experience directly from your mobile device.
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => setViewState('success')}
                  className="w-full bg-[#1f3f79] hover:bg-[#152e59] text-white font-semibold text-base py-3 px-4 rounded-full transition-all cursor-pointer shadow-2xs text-center"
                >
                  Make payment
                </button>
              </div>

              {/* Card 3: Bank transfer */}
              <div className="border-2 border-slate-400 rounded-2xl p-7 sm:p-8 md:p-9 flex flex-col justify-between bg-white shadow-md hover:shadow-lg transition-all min-h-[380px]">
                <div>
                  <h3 className="text-xl sm:text-[22px] font-bold text-[#1f3f79] mb-6 sm:mb-8">
                    Bank transfer
                  </h3>
                  <p className="text-[#1f3f79] text-xs sm:text-[13px] leading-relaxed mb-4 font-normal">
                    To complete your payment securely and conveniently, via the details below:
                  </p>

                  <div className="space-y-1.5 text-xs sm:text-[13px] text-[#1f3f79] mb-6 font-normal">
                    <div className="flex justify-start gap-2">
                      <span className="font-bold text-[#1f3f79] min-w-[120px]">Account Name:</span>
                      <span>Rent2buycars.LTD</span>
                    </div>
                    <div className="flex justify-start gap-2">
                      <span className="font-bold text-[#1f3f79] min-w-[120px]">Bank Name:</span>
                      <span>Lloyds</span>
                    </div>
                    <div className="flex justify-start gap-2">
                      <span className="font-bold text-[#1f3f79] min-w-[120px]">Account Number:</span>
                      <span>123456789</span>
                    </div>
                    <div className="flex justify-start gap-2">
                      <span className="font-bold text-[#1f3f79] min-w-[120px]">IBAN:</span>
                      <span>12-34-56</span>
                    </div>
                    <div className="flex justify-start gap-2">
                      <span className="font-bold text-[#1f3f79] min-w-[120px]">SWIFT/BIC:</span>
                      <span>OOOOOO</span>
                    </div>
                    <div className="flex justify-start gap-2">
                      <span className="font-bold text-[#1f3f79] min-w-[120px]">Reference:</span>
                      <span className="leading-tight">Please include your name and vehicle registration number</span>
                    </div>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setViewState('success')}
                  className="w-full bg-[#1f3f79] hover:bg-[#152e59] text-white font-semibold text-base py-3 px-4 rounded-full transition-all cursor-pointer shadow-2xs text-center"
                >
                  Make payment
                </button>
              </div>

            </div>
          </div>

        )}

      </main>

      {/* Bottom Light Purple Shadow / Gradient Section with Back Button */}
      <div className="w-full bg-gradient-to-b from-[#ece7fb] via-[#ffffff] to-[#ffffff] pt-12 pb-16 text-center shadow-[inset_0_12px_24px_-8px_rgba(180,165,240,0.35)] flex justify-center items-center mt-auto">
        <button
          type="button"
          onClick={onBack}
          className="border border-[#2f4d7e] text-[#2f4d7e] font-semibold text-sm px-8 py-1.5 rounded-full hover:bg-[#2f4d7e] hover:text-white transition-all cursor-pointer bg-white/70 shadow-xs"
        >
          Back
        </button>
      </div>

    </div>
  );
}