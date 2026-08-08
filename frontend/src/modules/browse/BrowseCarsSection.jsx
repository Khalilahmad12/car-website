import React from 'react';
import Header from '../modules/layout/Header';
import Footer from '../modules/layout/Footer';
import CarDetailSection from '../modules/car-detail/CarDetailSection';

export default function BrowseCarsPage({
  selectedCar,
  onGoToHomeCars,
  onBack,
  onApply,
  onHomeClick,
  onSearchClick,
  onFAQClick,
  onEnquiriesClick,
  enquiriesCount,
  onPaymentClick,
  onAccountClick,
  onApplicationClick,
  onTrackApplicationClick,
  onCookiePolicyClick,
  onPrivacyPolicyClick,
  onTermsClick,
  currentView
}) {
  return (
    <div id="browse-cars-page" className="bg-[#83c639] min-h-screen flex flex-col select-none">
      <Header
        onHomeClick={onHomeClick}
        onSearchClick={onSearchClick}
        onFAQClick={onFAQClick}
        onEnquiriesClick={onEnquiriesClick}
        enquiriesCount={enquiriesCount}
        onTrackApplicationClick={onTrackApplicationClick}
        onApplicationClick={onApplicationClick}
        onPaymentClick={onPaymentClick}
        currentView="browse"
      />

      {selectedCar ? (
        <main className="flex-1 pt-24 sm:pt-28 bg-[#eaeef4]">
          <CarDetailSection
            car={selectedCar}
            onBack={onBack}
            onApply={onApply || onApplicationClick}
          />
        </main>
      ) : (
        <>
          {/* Top Green Banner with Header Overlay */}
          <div 
            className="w-full pt-28 sm:pt-36 pb-12 sm:pb-16 px-6 sm:px-12 md:px-20 lg:px-28 xl:px-36 shadow-inner bg-cover bg-top bg-no-repeat bg-[#83c639]"
            style={{ backgroundImage: "url('https://rent2-buy-images.vercel.app/section-bg%20(1).png')" }}
          >
            <h1 className="font-sans font-extrabold text-4xl sm:text-5xl md:text-[56px] text-[#11223f] tracking-tight ps-40">
              Browse cars
            </h1>
          </div>

          <div className="w-full flex-1 bg-white">
            <div className="bg-white rounded-b-3xl rounded-t-none shadow-[0_25px_60px_-15px_rgba(0,0,0,0.15),0_10px_30px_rgba(0,0,0,0.06)] border-b border-slate-200/80 px-6 py-14 md:px-16 md:py-20 text-center">
              <div className="max-w-xl mx-auto space-y-6">
                
                {/* Car Silhouette Icon Badge */}
                <div className="w-20 h-20 mx-auto rounded-full bg-[#83c639]/15 border-2 border-[#83c639] flex items-center justify-center text-[#1f3f79] shadow-sm">
                  <svg className="w-10 h-10 text-[#1f3f79]" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M19 11h3c.6 0 1-.4 1-1V9c0-1.1-.9-2-2-2h-3.2l-2.3-3.4C15.2 3.2 14.6 3 14 3H8c-.6 0-1.2.2-1.5.6L4.2 7H2C.9 7 0 7.9 0 9v3c0 .6.4 1 1 1h1.1c.4 1.7 2 3 3.9 3s3.5-1.3 3.9-3h4.2c.4 1.7 2 3 3.9 3s3.5-1.3 3.9-3H23c.6 0 1-.4 1-1v-1c0-.6-.4-1-1-1h-4zm-13 4c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2zm12 0c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2z" />
                  </svg>
                </div>

                <h2 className="text-2xl sm:text-3xl font-extrabold text-[#1f3f79] tracking-tight">
                  Please select your car
                </h2>

                <p className="text-slate-600 text-sm sm:text-base font-medium leading-relaxed max-w-md mx-auto">
                  Please select a car from our available lineup on the home page to view its full details, features, and specifications.
                </p>

                <div className="pt-2">
                  <button
                    type="button"
                    onClick={onGoToHomeCars}
                    className="bg-[#5cb811] hover:bg-[#4ea20e] text-white font-extrabold text-base sm:text-lg px-9 py-3.5 rounded-full transition-all duration-200 shadow-[0_8px_20px_rgba(92,184,17,0.3)] hover:shadow-[0_12px_25px_rgba(92,184,17,0.4)] hover:scale-[1.02] active:scale-[0.98] cursor-pointer inline-flex items-center gap-2.5 tracking-tight"
                  >
                    <span>Select Your Car</span>
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                    </svg>
                  </button>
                </div>

              </div>
            </div>
          </div>

          {/* Bottom Purple Shadow / Gradient Section with Back Button */}
          <div className="w-full bg-gradient-to-b from-[#ece7fb] via-[#ffffff] to-[#ffffff] pt-10 pb-12 text-center flex justify-center items-center shadow-[inset_0_12px_24px_-8px_rgba(180,165,240,0.35)]">
            <button
              type="button"
              onClick={onBack}
              className="border border-[#2f4d7e] text-[#2f4d7e] font-semibold text-sm px-8 py-1.5 rounded-full hover:bg-[#2f4d7e] hover:text-white transition-all cursor-pointer bg-white/70 shadow-sm"
            >
              Back
            </button>
          </div>
        </>
      )}

      <Footer
        onPaymentClick={onPaymentClick}
        onAccountClick={onAccountClick}
        onApplicationClick={onApplicationClick}
        onTrackApplicationClick={onTrackApplicationClick}
        onCookiePolicyClick={onCookiePolicyClick}
        onPrivacyPolicyClick={onPrivacyPolicyClick}
        onTermsClick={onTermsClick}
      />
    </div>
  );
}

