import React from 'react';

export default function PrivacyPolicySection({ onBack, onTermsClick }) {
  return (
    <div id="privacy-policy-page" className="bg-white min-h-screen flex flex-col font-sans select-none text-[#1e293b]">
      
      {/* Top Green Hero Banner */}
      <div 
        className="w-full pt-28 sm:pt-36 pb-12 sm:pb-16 bg-[#83c639] bg-cover bg-center bg-no-repeat shadow-xs"
        style={{ backgroundImage: "url('https://rent2-buy-images.vercel.app/section-bg%20(1).png')" }}
      >
        <div className="max-w-6xl mx-auto px-6 sm:px-12 md:px-16 text-left">
          <h1 className="text-4xl sm:text-5xl md:text-[54px] font-black text-[#0b121b] tracking-tight">
            Privacy policy
          </h1>
        </div>
      </div>

      {/* Main Content Area */}
      <main className="flex-1 max-w-4xl w-full mx-auto px-6 sm:px-12 md:px-16 py-10 md:py-14 bg-white text-left">
        
        {/* Headings */}
        <div className="flex items-center justify-between sm:justify-start sm:gap-20 mb-8">
          <h2 className="text-2xl sm:text-3xl font-bold text-[#213a69] tracking-tight">
            Privacy policy
          </h2>
          {onTermsClick ? (
            <button
              type="button"
              onClick={onTermsClick}
              className="text-2xl sm:text-3xl font-bold text-[#213a69] tracking-tight hover:text-[#83c639] transition-colors cursor-pointer bg-transparent border-none p-0"
            >
              Terms and conditions
            </button>
          ) : (
            <h2 className="text-2xl sm:text-3xl font-bold text-[#213a69] tracking-tight">
              Terms and conditions
            </h2>
          )}
        </div>

        <div className="space-y-6 text-[#213a69]">
          
          <p className="text-base sm:text-lg font-normal leading-relaxed text-[#213a69]">
            At Rent2buy, we are committed to protecting your privacy and ensuring the security of your personal information. This Privacy Policy explains how we collect, use, and safeguard your data when you visit our website and use our rent-to-buy car services.
          </p>

          <div className="space-y-1.5">
            <h3 className="font-bold text-lg sm:text-xl text-[#213a69]">
              Information We Collect
            </h3>
            <ul className="list-disc pl-5 space-y-1.5 text-base sm:text-lg font-normal leading-relaxed text-[#213a69]">
              <li>
                <span className="font-normal text-[#213a69]">Personal details:</span> Name, contact information, driving license details, and identification documents
              </li>
              <li>
                <span className="font-normal text-[#213a69]">Financial information:</span> Payment details and credit history
              </li>
              <li>
                <span className="font-normal text-[#213a69]">Usage data:</span> Website browsing behaviour, IP address, and device information
              </li>
            </ul>
          </div>

          <div className="space-y-1.5">
            <h3 className="font-bold text-lg sm:text-xl text-[#213a69]">
              How We Use Your Information
            </h3>
            <ul className="list-disc pl-5 space-y-1.5 text-base sm:text-lg font-normal leading-relaxed text-[#213a69]">
              <li>To process your application and manage your rental agreement</li>
              <li>To communicate with you regarding your account and service updates</li>
              <li>To improve our website and services</li>
              <li>To ensure security and prevent fraud</li>
            </ul>
          </div>

          <div className="space-y-1.5">
            <h3 className="font-bold text-lg sm:text-xl text-[#213a69]">
              Sharing Your Data
            </h3>
            <p className="text-base sm:text-lg font-normal leading-relaxed text-[#213a69]">
              We do not sell or rent your personal information. We may share data with trusted service providers, partners, or authorities when required by law or to facilitate your application process.
            </p>
          </div>

          <div className="space-y-1.5">
            <h3 className="font-bold text-lg sm:text-xl text-[#213a69]">
              Data Security
            </h3>
            <p className="text-base sm:text-lg font-normal leading-relaxed text-[#213a69]">
              We implement industry-standard security measures to protect your information from unauthorised access, alteration, or disclosure.
            </p>
          </div>

          <div className="space-y-1.5">
            <h3 className="font-bold text-lg sm:text-xl text-[#213a69]">
              Your Rights
            </h3>
            <p className="text-base sm:text-lg font-normal leading-relaxed text-[#213a69]">
              You have the right to access, correct, or delete your personal data. You can also opt-out of marketing communications at any time.
            </p>
          </div>

          <div className="space-y-1.5">
            <h3 className="font-bold text-lg sm:text-xl text-[#213a69]">
              Cookies and Tracking Technologies
            </h3>
            <p className="text-base sm:text-lg font-normal leading-relaxed text-[#213a69]">
              Our website uses cookies to enhance user experience and gather analytics. You can manage cookie preferences through your browser settings.
            </p>
          </div>

          <div className="space-y-1.5">
            <h3 className="font-bold text-lg sm:text-xl text-[#213a69]">
              Changes to This Privacy Policy
            </h3>
            <p className="text-base sm:text-lg font-normal leading-relaxed text-[#213a69]">
              We may update this policy periodically. Any changes will be posted on this page with an updated effective date.
            </p>
          </div>

          <div className="space-y-1.5">
            <h3 className="font-bold text-lg sm:text-xl text-[#213a69]">
              Contact Us
            </h3>
            <p className="text-base sm:text-lg font-normal leading-relaxed text-[#213a69]">
              If you have any questions or concerns about our Privacy Policy, please contact us.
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