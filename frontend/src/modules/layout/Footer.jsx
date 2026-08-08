import React from 'react';

const MockMapComponent = () => (
  <div className="relative rounded-2xl overflow-hidden border border-slate-800 h-[120px] w-full bg-[#c9e6db] shadow-sm select-none">
    <svg className="absolute inset-0 w-full h-full" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 120" preserveAspectRatio="none">
      <rect width="320" height="120" fill="#c9e6db" />
      <path d="M-20,-10 Q30,40 10,80 T-10,130" fill="#adc9e6" />
      <path d="M 40,-10 C 60,30 20,70 30,130" stroke="#edf7f4" strokeWidth="2" fill="none" />
      <path d="M 120,-10 C 90,40 110,80 100,130" stroke="#edf7f4" strokeWidth="2.5" fill="none" />
      <path d="M 220,-10 C 240,40 210,80 230,130" stroke="#edf7f4" strokeWidth="2" fill="none" />
      <path d="M-10,65 L330,65" stroke="#ffffff" strokeWidth="7" fill="none" />
      <path d="M-10,65 L330,65" stroke="#cbdcd5" strokeWidth="5" fill="none" />
      
      <path 
        d="M30,95 Q140,82 170,55 T295,85" 
        stroke="#e11d48" 
        strokeWidth="2.2" 
        strokeDasharray="4 3" 
        fill="none" 
      />

      <g transform="translate(70, 58)">
        <rect x="0" y="0" width="18" height="12" rx="2" fill="#0056b3" />
        <text x="9" y="9" fill="#ffffff" fontSize="7.5" fontWeight="bold" textAnchor="middle" fontFamily="sans-serif">M67</text>
      </g>
      <g transform="translate(190, 58)">
        <rect x="0" y="0" width="18" height="12" rx="2" fill="#0056b3" />
        <text x="9" y="9" fill="#ffffff" fontSize="7.5" fontWeight="bold" textAnchor="middle" fontFamily="sans-serif">M67</text>
      </g>

      <text x="20" y="44" fill="#1e293b" fontSize="9.5" fontWeight="bold" fontFamily="sans-serif">Audenshaw</text>
      <circle cx="20" cy="50" r="3.5" fill="#e11d48" stroke="#ffffff" strokeWidth="1.2" />

      <g transform="translate(250, 80)">
        <text x="40" y="10" fill="#1e293b" fontSize="9.5" fontWeight="bold" fontFamily="sans-serif" textAnchor="end">Mottram in</text>
        <text x="40" y="21" fill="#1e293b" fontSize="9.5" fontWeight="bold" fontFamily="sans-serif" textAnchor="end">Longdendale</text>
      </g>
      <circle cx="295" cy="85" r="3.5" fill="#e11d48" stroke="#ffffff" strokeWidth="1.2" />
    </svg>
  </div>
);

export default function Footer({ onContactClick, onMessageUsClick, onPaymentClick, onAccountClick, onApplicationClick, onTrackApplicationClick, onCookiePolicyClick, onPrivacyPolicyClick, onTermsClick, onAdminClick }) {
  return (
    <footer id="footer" className="bg-[#0a131f] text-slate-300 pt-18 pb-6">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-x-36 gap-y-8">
          
          <div className="space-y-4">
            {onContactClick ? (
              <button
                onClick={onContactClick}
                className="text-white text-3xl font-semibold tracking-normal font-display hover:text-[#8cc63f] transition-colors cursor-pointer bg-transparent border-none text-left pb-5"
              >
                Contact us
              </button>
            ) : (
              <h3 className="text-white text-xl font-extrabold tracking-tight font-display">
                Contact us
              </h3>
            )}
            
            <div className="flex flex-col space-y-2.5">
              <a
                href="https://wa.me/4479460192" 
                target="_blank" 
                referrerPolicy="no-referrer"
                className="border border-white  text-white font-semibold text-[12px] py-2 px-3 rounded-lg text-center block transition-all duration-300 active:scale-[0.98]"
              >
                WhatsApp
              </a>
              <button
                onClick={onMessageUsClick || onContactClick || (() => alert("Thank you! Please use WhatsApp or enquire about a car to reach us immediately."))}
                className="border border-white text-white font-semibold text-[12px] py-2 px-3 rounded-lg text-center block transition-all duration-300 active:scale-[0.98] cursor-pointer"
              >
                Message
              </button>
            </div>

            <div className="pt-1 cursor-pointer" onClick={onContactClick}>
              <MockMapComponent />
            </div>
          </div>

          <div className="space-y-3">
            <h3 className="text-white text-3xl font-semibold tracking-normal font-display pb-5">
              Quick links
            </h3>
            <ul className="space-y-1 text-[12px] font-medium text-slate-300" id="footer-quick-links">
              <li>
                {onPaymentClick ? (
                  <button
                    onClick={onPaymentClick}
                    className="hover:text-white transition-colors block text-left bg-transparent border-none cursor-pointer w-full p-0 font-medium text-[13px]"
                  >
                    Make a payment
                  </button>
                ) : (
                  <a href="#available-cars" className="hover:text-white transition-colors block">
                    Make a payment
                  </a>
                )}
              </li>
              <li>
                {onAccountClick ? (
                  <button
                    onClick={onAccountClick}
                    className="hover:text-white transition-colors block text-left bg-transparent border-none cursor-pointer w-full p-0 font-medium text-[13px]"
                  >
                    Set up your account
                  </button>
                ) : (
                  <a href="#journey" className="hover:text-white transition-colors block">
                    Set up your account
                  </a>
                )}
              </li>
              {onApplicationClick && (
                <li>
                  <button
                    onClick={onApplicationClick}
                    className="hover:text-white transition-colors block text-left bg-transparent border-none cursor-pointer w-full p-0 font-medium text-[13px]"
                  >
                    Start application
                  </button>
                </li>
              )}
              {onTrackApplicationClick && (
                <li>
                  <button
                    onClick={onTrackApplicationClick}
                    className="hover:text-white transition-colors block text-left bg-transparent border-none cursor-pointer w-full p-0 font-medium text-[13px]"
                  >
                    Track application
                  </button>
                </li>
              )}
              <li>
                <a href="#why-choose-us" className="hover:text-white transition-colors block">
                  Make a claim
                </a>
              </li>
              <li>
                {onCookiePolicyClick ? (
                  <button
                    onClick={onCookiePolicyClick}
                    className="hover:text-white transition-colors block text-left bg-transparent border-none cursor-pointer w-full p-0 font-medium text-[13px]"
                  >
                    Cookies Policy
                  </button>
                ) : (
                  <a href="#" className="hover:text-white transition-colors block">
                    Cookies Policy
                  </a>
                )}
              </li>
              <li>
                {onPrivacyPolicyClick ? (
                  <button
                    onClick={onPrivacyPolicyClick}
                    className="hover:text-white transition-colors block text-left bg-transparent border-none cursor-pointer w-full p-0 font-medium text-[13px]"
                  >
                    Privacy Policy
                  </button>
                ) : (
                  <a href="#" className="hover:text-white transition-colors block">
                    Privacy Policy
                  </a>
                )}
              </li>
              <li>
                {onTermsClick ? (
                  <button
                    onClick={onTermsClick}
                    className="hover:text-white transition-colors block text-left bg-transparent border-none cursor-pointer w-full p-0 font-medium text-[13px]"
                  >
                    Terms & Conditions
                  </button>
                ) : (
                  <a href="#" className="hover:text-white transition-colors block">
                    Terms & Conditions
                  </a>
                )}
              </li>
              <li>
                {onContactClick ? (
                  <button
                    onClick={onContactClick}
                    className="hover:text-white transition-colors block text-left bg-transparent border-none cursor-pointer w-full p-0 font-medium text-[13px]"
                  >
                    Help Centre
                  </button>
                ) : (
                  <a href="#" className="hover:text-white transition-colors block">
                    Help Centre
                  </a>
                )}
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors block">
                  Complaints Procedure
                </a>
              </li>
              {onAdminClick && (
                <li>
                  <button
                    onClick={onAdminClick}
                    className="hover:text-[#8cc63f] transition-colors block text-left bg-transparent border-none cursor-pointer w-full p-0 font-bold text-[13px] text-slate-400"
                  >
                    Admin Portal
                  </button>
                </li>
              )}
            </ul>
          </div>

          <div className="space-y-3">
            <h3 className="text-white text-3xl font-semibold tracking-normal font-display pb-5">
              Opening hours
            </h3>
            
            <div className="space-y-1 text-[13px] font-medium" id="footer-opening-hours">
              <div className="flex justify-between items-center pb-1 border-b-2 border-[#8ade3f]/40">
                <span>Monday</span>
                <span className="font-semibold text-slate-200">09.00 - 17.30</span>
              </div>
              <div className="flex justify-between items-center pb-1 border-b-2 border-[#8ade3f]/40">
                <span>Tuesday</span>
                <span className="font-semibold text-slate-200">09.00 - 17.30</span>
              </div>
              <div className="flex justify-between items-center pb-1 border-b-2 border-[#8ade3f]/40">
                <span>Wednesday</span>
                <span className="font-semibold text-slate-200">09.00 - 17.30</span>
              </div>
              <div className="flex justify-between items-center pb-1 border-b-2 border-[#8ade3f]/40">
                <span>Thursday</span>
                <span className="font-semibold text-slate-200">09.00 - 17.30</span>
              </div>
              <div className="flex justify-between items-center pb-1 border-b-2 border-[#8ade3f]/40">
                <span>Friday</span>
                <span className="font-semibold text-slate-200">09.00 - 17.30</span>
              </div>
              <div className="flex justify-between items-center pb-1 border-b-2 border-[#8ade3f]/40">
                <span>Saturday</span>
                <span className="font-semibold text-slate-200">09.00 - 13.30</span>
              </div>
              <div className="flex justify-between items-center pb-1 border-b-2 border-[#8ade3f]/40">
                <span>Sunday</span>
                <span className="text-slate-400">closed</span>
              </div>
            </div>

           
          </div>

        </div>

        <div className="mt-8 pt-4 border-t border-slate-800/60 flex justify-end text-[11px] text-white font-medium">
          <span>2026 R2buy.com All Rights Reserved</span>
        </div>

      </div>
    </footer>
  );
}
