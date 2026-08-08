import React from 'react';

export default function TermsAndConditionsSection({ onBack }) {
  return (
    <div id="terms-section" className="bg-white min-h-screen flex flex-col font-sans select-none text-[#1e293b]">
      
      {/* Top Green Hero Banner */}
      <div 
        className="w-full pt-28 sm:pt-36 pb-12 sm:pb-16 bg-[#83c639] bg-cover bg-center bg-no-repeat shadow-xs"
        style={{ backgroundImage: "url('https://rent2-buy-images.vercel.app/section-bg%20(1).png')" }}
      >
        <div className="max-w-6xl mx-auto px-6 sm:px-12 md:px-16 text-left">
          <h1 className="text-4xl sm:text-5xl md:text-[54px] font-black text-[#0b121b] tracking-tight">
            Terms and conditions
          </h1>
        </div>
      </div>

      {/* Main Content Area */}
      <main className="flex-1 max-w-4xl w-full mx-auto px-6 sm:px-12 md:px-16 py-10 md:py-14 bg-white text-left">
        
        {/* Main Section Heading */}
        <h2 className="text-2xl sm:text-3xl font-bold text-[#213a69] tracking-tight mb-8">
          Terms and conditions
        </h2>

        <div className="space-y-6 text-[#213a69]">
          
          <p className="text-base sm:text-lg font-normal leading-relaxed text-[#213a69]">
            Welcome to our Rent-to-Buy Car Scheme. Please read these Terms and Conditions carefully before engaging with our services. By participating in our scheme, you agree to comply with the following:
          </p>

          <div className="space-y-1">
            <h3 className="font-bold text-lg sm:text-xl text-[#213a69]">
              Eligibility:
            </h3>
            <p className="text-base sm:text-lg font-normal leading-relaxed text-[#213a69]">
              Applicants must meet our eligibility criteria, including valid driver's license, minimum age requirement, and creditworthiness. Approval is subject to our review.
            </p>
          </div>

          <div className="space-y-1">
            <h3 className="font-bold text-lg sm:text-xl text-[#213a69]">
              Rental Agreement:
            </h3>
            <p className="text-base sm:text-lg font-normal leading-relaxed text-[#213a69]">
              The rental period, payment schedule, and vehicle details will be specified in your individual contract. Payments must be made on time as agreed.
            </p>
          </div>

          <div className="space-y-1">
            <h3 className="font-bold text-lg sm:text-xl text-[#213a69]">
              Ownership Option:
            </h3>
            <p className="text-base sm:text-lg font-normal leading-relaxed text-[#213a69]">
              The option to purchase the vehicle at the end of the rental term is subject to the terms outlined in your agreement. The final purchase price and conditions will be communicated prior to the end of the rental period.
            </p>
          </div>

          <div className="space-y-1">
            <h3 className="font-bold text-lg sm:text-xl text-[#213a69]">
              Payments:
            </h3>
            <p className="text-base sm:text-lg font-normal leading-relaxed text-[#213a69]">
              Monthly payments are due on the specified date. Late payments may incur additional charges or penalties and could affect your ability to buy the vehicle.
            </p>
          </div>

          <div className="space-y-1">
            <h3 className="font-bold text-lg sm:text-xl text-[#213a69]">
              Vehicle Condition:
            </h3>
            <p className="text-base sm:text-lg font-normal leading-relaxed text-[#213a69]">
              You are responsible for maintaining the vehicle in good condition. Damage beyond normal wear and tear may be charged upon return or at purchase.
            </p>
          </div>

          <div className="space-y-1">
            <h3 className="font-bold text-lg sm:text-xl text-[#213a69]">
              Early Termination:
            </h3>
            <p className="text-base sm:text-lg font-normal leading-relaxed text-[#213a69]">
              Early termination of the rental agreement may involve fees or penalties. Specific conditions will be detailed in your contract.
            </p>
          </div>

          <div className="space-y-1">
            <h3 className="font-bold text-lg sm:text-xl text-[#213a69]">
              Cancellation and Refunds:
            </h3>
            <p className="text-base sm:text-lg font-normal leading-relaxed text-[#213a69]">
              Cancellations are subject to our cancellation policy. Refunds, if applicable, will be processed according to the terms specified in your agreement.
            </p>
          </div>

          <div className="space-y-1">
            <h3 className="font-bold text-lg sm:text-xl text-[#213a69]">
              Purchase Process:
            </h3>
            <p className="text-base sm:text-lg font-normal leading-relaxed text-[#213a69]">
              To exercise your option to buy, notify us within the specified period and fulfill any remaining financial obligations. The vehicle will be transferred upon full payment.
            </p>
          </div>

          <div className="space-y-1">
            <h3 className="font-bold text-lg sm:text-xl text-[#213a69]">
              Liability and Insurance:
            </h3>
            <p className="text-base sm:text-lg font-normal leading-relaxed text-[#213a69]">
              You must ensure the vehicle is insured according to legal requirements throughout the rental period.
            </p>
          </div>

          <div className="space-y-1">
            <h3 className="font-bold text-lg sm:text-xl text-[#213a69]">
              Amendments:
            </h3>
            <p className="text-base sm:text-lg font-normal leading-relaxed text-[#213a69]">
              We reserve the right to amend these Terms and Conditions at any time. Any changes will be communicated and will take effect immediately.
            </p>
          </div>

          <div className="space-y-1">
            <h3 className="font-bold text-lg sm:text-xl text-[#213a69]">
              Governing Law:
            </h3>
            <p className="text-base sm:text-lg font-normal leading-relaxed text-[#213a69]">
              These terms are governed by the laws of the UK.
            </p>
          </div>

          <p className="text-base sm:text-lg font-normal leading-relaxed text-[#213a69] pt-2">
            For any questions or further clarification, please contact our customer service team.
          </p>

        </div>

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