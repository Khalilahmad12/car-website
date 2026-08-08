import React from 'react';

export default function CookiePolicySection({ onBack }) {
  return (
    <div id="cookie-policy-page" className="bg-white min-h-screen flex flex-col font-sans select-none text-[#1e293b]">
      
      {/* Top Green Hero Banner */}
      <div 
        className="w-full pt-28 sm:pt-36 pb-12 sm:pb-16 bg-[#83c639] bg-cover bg-center bg-no-repeat shadow-xs"
        style={{ backgroundImage: "url('https://rent2-buy-images.vercel.app/section-bg%20(1).png')" }}
      >
        <div className="max-w-6xl mx-auto px-6 sm:px-12 md:px-16 text-left">
          <h1 className="text-4xl sm:text-5xl md:text-[54px] font-black text-[#0b121b] tracking-tight">
            Cookie policy
          </h1>
        </div>
      </div>

      {/* Main Content Area */}
      <main className="flex-1 max-w-4xl w-full mx-auto px-6 sm:px-12 md:px-16 py-10 md:py-14 bg-white text-left">
        
        <h2 className="text-2xl sm:text-3xl font-bold text-[#213a69] tracking-tight mb-8">
          Cookies policy
        </h2>

        <div className="space-y-6 text-[#213a69]">
          
          <p className="text-sm sm:text-base font-normal leading-relaxed text-[#213a69]">
            Our website uses cookies to enhance your browsing experience, analyse site traffic, and improve our services. This Cookies Policy explains what cookies are, how we use them, and how you can manage your cookie preferences.
          </p>

          <div className="space-y-1.5">
            <h3 className="font-bold text-base sm:text-lg text-[#213a69]">
              What Are Cookies?
            </h3>
            <p className="text-sm sm:text-base font-normal leading-relaxed text-[#213a69]">
              Cookies are small text files stored on your device when you visit a website. They help us recognize your browser and remember your preferences or actions.
            </p>
          </div>

          <div className="space-y-1.5">
            <h3 className="font-bold text-base sm:text-lg text-[#213a69]">
              How We Use Cookies?
            </h3>
            <ul className="list-disc pl-5 space-y-1 text-sm sm:text-base font-normal leading-relaxed text-[#213a69]">
              <li>To ensure the website functions properly</li>
              <li>To analyse website usage and improve our services</li>
              <li>To personalize your experience</li>
              <li>To remember your preferences and settings</li>
            </ul>
          </div>

          <div className="space-y-1.5">
            <h3 className="font-bold text-base sm:text-lg text-[#213a69]">
              Types of Cookies We Use
            </h3>
            <ul className="list-disc pl-5 space-y-1 text-sm sm:text-base font-normal leading-relaxed text-[#213a69]">
              <li><span className="font-semibold text-[#213a69]">Essential Cookies:</span> Necessary for the website to operate smoothly</li>
              <li><span className="font-semibold text-[#213a69]">Analytics Cookies:</span> To understand how visitors interact with our website</li>
              <li><span className="font-semibold text-[#213a69]">Marketing Cookies:</span> To deliver relevant advertisements and offers</li>
            </ul>
          </div>

          <div className="space-y-1.5">
            <h3 className="font-bold text-base sm:text-lg text-[#213a69]">
              Managing Cookies
            </h3>
            <p className="text-sm sm:text-base font-normal leading-relaxed text-[#213a69]">
              You can control or delete cookies through your browser settings. Please note that disabling cookies may affect your experience and some features of our website.
            </p>
          </div>

          <div className="space-y-1.5">
            <h3 className="font-bold text-base sm:text-lg text-[#213a69]">
              Your Consent*
            </h3>
            <p className="text-sm sm:text-base font-normal leading-relaxed text-[#213a69]">
              By continuing to use our website, you agree to our use of cookies as described in this policy. You can withdraw your consent at any time by adjusting your browser settings.
            </p>
          </div>

          <div className="space-y-1.5">
            <h3 className="font-bold text-base sm:text-lg text-[#213a69]">
              Contact Us*
            </h3>
            <p className="text-sm sm:text-base font-normal leading-relaxed text-[#213a69]">
              If you have questions about our Cookies Policy, please contact us at [contact information].
            </p>
          </div>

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