import React from 'react';
import Header from '../layout/Header';
import Footer from '../layout/Footer';

export default function ContactSection({ onBack, onMessageUsClick, ...headerFooterNavProps }) {
  const handleMessage = () => {
    if (onMessageUsClick) {
      onMessageUsClick();
    } else if (headerFooterNavProps.onMessageUsClick) {
      headerFooterNavProps.onMessageUsClick();
    } else {
      window.open('https://wa.me/4479460192', '_blank');
    }
  };

  const handleCall = () => {
    window.location.href = 'tel:08001234567';
  };

  return (
    <div id="contact-page" className="bg-white min-h-screen flex flex-col font-sans select-none text-[#1e293b]">
      {/* Fixed Top Header */}
      <Header {...headerFooterNavProps} currentView="contact" />

      {/* Top Green Hero Banner */}
      <div 
        className="w-full pt-28 sm:pt-36 pb-12 sm:pb-16 bg-[#83c639] bg-cover bg-center bg-no-repeat shadow-xs"
        style={{ backgroundImage: "url('https://rent2-buy-images.vercel.app/section-bg%20(1).png')" }}
      >
        <div className="max-w-6xl mx-auto px-6 sm:px-12 md:px-16 text-left">
          <h1 className="text-4xl sm:text-5xl md:text-[54px] font-black text-[#0b121b] tracking-tight">
            Contact us
          </h1>
        </div>
      </div>

      {/* Main Content Area */}
      <main className="flex-1 max-w-5xl w-full mx-auto px-6 sm:px-12 md:px-16 py-10 md:py-14 bg-white text-left">
        
        {/* Title & Subtitle */}
        <div className="mb-10">
          <h2 className="text-2xl sm:text-3xl font-bold text-[#213a69] tracking-tight mb-2 text-left">
            How to find us
          </h2>
          <p className="mt-6 mb-8 text-[#213a69] text-sm sm:text-base font-medium text-center max-w-lg mx-auto">
            Complete your purchase by providing us with your payment details
          </p>
        </div>

        {/* Map Container */}
        <div className="relative rounded-3xl overflow-hidden border border-slate-200/90 shadow-sm bg-[#dbebde] h-[360px] sm:h-[420px] w-full mb-12">
          <a
            href="https://maps.google.com/?q=Hyde+Road+Hyde+Manchester+SK16+1AA"
            target="_blank"
            rel="noopener noreferrer"
            className="block w-full h-full relative cursor-pointer group"
            title="Open in Google Maps"
          >
            <svg
              className="w-full h-full object-cover"
              viewBox="0 0 900 450"
              preserveAspectRatio="xMidYMid slice"
              xmlns="http://www.w3.org/2000/svg"
            >
              {/* Background Countryside / Base map */}
              <rect width="900" height="450" fill="#dceddc" />

              {/* Urban areas */}
              <path d="M 50,0 L 420,0 L 450,120 L 380,280 L 150,450 L 0,450 Z" fill="#e2e4dd" />
              <path d="M 280,240 Q 380,200 480,260 T 520,380 L 220,450 Z" fill="#dedfd7" />

              {/* Waterways */}
              <path d="M -10,180 Q 120,160 220,200 T 320,260 T 420,310 T 520,300" fill="none" stroke="#b3d8f7" strokeWidth="12" />
              <path d="M 120,0 Q 180,100 160,220" fill="none" stroke="#b3d8f7" strokeWidth="8" />
              <path d="M 680,180 Q 720,220 780,210" fill="none" stroke="#b3d8f7" strokeWidth="10" />

              {/* Parks */}
              <ellipse cx="300" cy="210" rx="18" ry="12" fill="#a4d9aa" />
              <path d="M 310,230 Q 340,280 320,300 Z" fill="#a4d9aa" />
              <ellipse cx="380" cy="115" rx="22" ry="14" fill="#a4d9aa" />
              <ellipse cx="520" cy="335" rx="28" ry="16" fill="#a4d9aa" />

              {/* Roads / Highways */}
              <path d="M 330,0 Q 340,150 380,230 T 320,380 T 180,450" fill="none" stroke="#3b82f6" strokeWidth="4" />
              <path d="M 380,230 L 530,230" fill="none" stroke="#1d4ed8" strokeWidth="6" />

              {/* Local secondary roads */}
              <path d="M 0,160 L 900,260" fill="none" stroke="#ffffff" strokeWidth="5" />
              <path d="M 200,0 L 320,450" fill="none" stroke="#ffffff" strokeWidth="4" />
              <path d="M 450,0 L 500,450" fill="none" stroke="#ffffff" strokeWidth="4" />
              <path d="M 380,230 L 750,450" fill="none" stroke="#ffffff" strokeWidth="4" />
              <path d="M 150,300 L 900,320" fill="none" stroke="#ffffff" strokeWidth="4" />

              {/* Dotted Boundary */}
              <path
                d="M 400,205 Q 490,195 560,220 Q 580,270 540,310 Q 460,320 400,280 Z"
                fill="rgba(239, 68, 68, 0.06)"
                stroke="#ef4444"
                strokeWidth="2"
                strokeDasharray="4 3"
              />

              {/* M67 Badges */}
              <g transform="translate(415, 222)">
                <rect width="22" height="15" rx="3" fill="#1d4ed8" />
                <text x="11" y="11" fill="#ffffff" fontSize="9" fontWeight="bold" textAnchor="middle" fontFamily="sans-serif">M67</text>
              </g>
              <g transform="translate(485, 222)">
                <rect width="22" height="15" rx="3" fill="#1d4ed8" />
                <text x="11" y="11" fill="#ffffff" fontSize="9" fontWeight="bold" textAnchor="middle" fontFamily="sans-serif">M67</text>
              </g>

              {/* Map Labels */}
              <text x="180" y="165" fill="#1e293b" fontSize="20" fontWeight="900" fontFamily="sans-serif">Manchester</text>
              
              <g transform="translate(200, 100)">
                <circle cx="10" cy="10" r="8" fill="#a855f7" />
                <text x="22" y="11" fill="#7e22ce" fontSize="10" fontWeight="bold" fontFamily="sans-serif">Museum of Transport,</text>
                <text x="22" y="21" fill="#7e22ce" fontSize="10" fontWeight="bold" fontFamily="sans-serif">Greater Manchester</text>
              </g>

              <g transform="translate(220, 160)">
                <circle cx="8" cy="8" r="7" fill="#22c55e" />
                <text x="18" y="12" fill="#15803d" fontSize="10" fontWeight="bold" fontFamily="sans-serif">Etihad Stadium</text>
              </g>

              <text x="305" y="102" fill="#475569" fontSize="11" fontWeight="bold" fontFamily="sans-serif">Failsworth</text>

              <text x="370" y="120" fill="#15803d" fontSize="10" fontWeight="bold" fontFamily="sans-serif">Daisy Nook</text>
              <text x="370" y="131" fill="#15803d" fontSize="10" fontWeight="bold" fontFamily="sans-serif">Country Park</text>

              <text x="285" y="172" fill="#475569" fontSize="11" fontWeight="bold" fontFamily="sans-serif">Droylsden</text>
              <text x="370" y="160" fill="#334155" fontSize="12" fontWeight="bold" fontFamily="sans-serif">Ashton-under-Lyne</text>
              <text x="492" y="168" fill="#334155" fontSize="12" fontWeight="bold" fontFamily="sans-serif">Stalybridge</text>
              <text x="368" y="195" fill="#475569" fontSize="11" fontWeight="bold" fontFamily="sans-serif">Audenshaw</text>

              <g transform="translate(280, 212)">
                <circle cx="6" cy="6" r="5" fill="#22c55e" />
                <text x="15" y="10" fill="#15803d" fontSize="10" fontWeight="bold" fontFamily="sans-serif">Debdale Park</text>
              </g>

              <text x="398" y="240" fill="#334155" fontSize="12" fontWeight="bold" fontFamily="sans-serif">Denton</text>

              <g transform="translate(470, 248)">
                <text x="0" y="0" fill="#111827" fontSize="15" fontWeight="900" fontFamily="sans-serif">Hyde</text>
              </g>

              <g transform="translate(550, 222)">
                <text x="0" y="10" fill="#334155" fontSize="10" fontWeight="bold" fontFamily="sans-serif">Mottram in</text>
                <text x="0" y="20" fill="#334155" fontSize="10" fontWeight="bold" fontFamily="sans-serif">Longdendale</text>
              </g>

              <text x="555" y="278" fill="#475569" fontSize="11" fontWeight="bold" fontFamily="sans-serif">Broadbottom</text>
              <text x="668" y="270" fill="#334155" fontSize="12" fontWeight="bold" fontFamily="sans-serif">Glossop</text>
              <text x="305" y="308" fill="#1e293b" fontSize="16" fontWeight="900" fontFamily="sans-serif">Stockport</text>

              <g transform="translate(275, 280)">
                <circle cx="6" cy="6" r="5" fill="#22c55e" />
                <text x="15" y="10" fill="#15803d" fontSize="10" fontWeight="bold" fontFamily="sans-serif">Reddish Vale Park</text>
              </g>

              <g transform="translate(420, 310)">
                <circle cx="6" cy="6" r="5" fill="#a855f7" />
                <text x="15" y="10" fill="#7e22ce" fontSize="10" fontWeight="bold" fontFamily="sans-serif">Marple Aqueduct</text>
              </g>

              <g transform="translate(290, 345)">
                <circle cx="8" cy="8" r="7" fill="#ef4444" />
                <text x="8" y="11" fill="#ffffff" fontSize="9" fontWeight="bold" textAnchor="middle" fontFamily="sans-serif">H</text>
                <text x="20" y="12" fill="#dc2626" fontSize="10" fontWeight="bold" fontFamily="sans-serif">Stepping Hill Hospital</text>
              </g>

              <text x="500" y="338" fill="#15803d" fontSize="10" fontWeight="bold" fontFamily="sans-serif">Etherow Country Park</text>

              <g transform="translate(750, 312)">
                <circle cx="6" cy="6" r="5" fill="#22c55e" />
                <text x="15" y="10" fill="#15803d" fontSize="10" fontWeight="bold" fontFamily="sans-serif">Kinder Scout</text>
              </g>

              <rect x="730" y="15" width="155" height="32" rx="16" fill="#ffffff" opacity="0.9" />
              <text x="807" y="35" fill="#213a69" fontSize="11" fontWeight="bold" textAnchor="middle" fontFamily="sans-serif">
                Open in Google Maps ↗
              </text>
            </svg>
          </a>
        </div>

        {/* 3 Columns Section: Our Address, Message Us, Call Us */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start max-w-4xl mx-auto pt-2">
          
          {/* Column 1: Our Address */}
          <div className="text-left space-y-1">
            <h3 className="text-xl sm:text-2xl font-bold text-[#213a69] tracking-tight mb-2">
              Our address
            </h3>
            <div className="text-xs sm:text-sm text-[#213a69] font-medium leading-relaxed space-y-0.5">
              <p>Rent 2 Buy Ltd</p>
              <p>Unit 72</p>
              <p>Hyde Road</p>
              <p>Hyde</p>
              <p>Manchester</p>
              <p>SK16 1AA</p>
            </div>
          </div>

          {/* Column 2: Message Us Button */}
          <div className="flex items-center justify-center pt-2 md:pt-4">
            <button
              type="button"
              onClick={handleMessage}
              className="w-full border border-[#213a69] rounded-full py-3.5 px-6 flex items-center justify-center font-bold text-lg sm:text-xl text-[#213a69] hover:bg-[#213a69] hover:text-white transition-all cursor-pointer shadow-xs active:scale-[0.98]"
            >
              Message us
            </button>
          </div>

          {/* Column 3: Call Us Button */}
          <div className="flex items-center justify-center pt-2 md:pt-4">
            <button
              type="button"
              onClick={handleCall}
              className="w-full border border-[#213a69] rounded-full py-3.5 px-6 flex items-center justify-center font-bold text-lg sm:text-xl text-[#213a69] hover:bg-[#213a69] hover:text-white transition-all cursor-pointer shadow-xs active:scale-[0.98]"
            >
              Call us
            </button>
          </div>

        </div>

      </main>

      {/* Bottom Back Button Section */}
      <div className="w-full bg-gradient-to-b from-[#ece7fb] via-[#ffffff] to-[#ffffff] pt-12 pb-16 text-center shadow-[inset_0_12px_24px_-8px_rgba(180,165,240,0.35)] flex justify-center items-center mt-auto">
        <button
          type="button"
          onClick={onBack}
          className="border border-[#2f4d7e] text-[#2f4d7e] font-semibold text-sm px-8 py-1.5 rounded-full hover:bg-[#2f4d7e] hover:text-white transition-all cursor-pointer bg-white/70 shadow-xs"
        >
          Back
        </button>
      </div>

      <Footer {...headerFooterNavProps} />
    </div>
  );
}