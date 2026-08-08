import React from 'react';

const NoCreditCheckIcon = () => (
  <svg className="w-13 h-13 text-[#79c842] shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <rect width="20" height="14" x="2" y="5" rx="2" />
    <line x1="2" x2="22" y1="10" y2="10" />
    <line x1="2" x2="22" y1="21" y2="3" className="stroke-[#79c842]" strokeWidth="2.2" />
  </svg>
);

const UpgradeIcon = () => (
  <svg className="w-13 h-13 text-[#79c842] shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10" />
    <polyline points="16 12 12 8 8 12" />
    <line x1="12" x2="12" y1="16" y2="8" />
  </svg>
);

const QuickSimpleIcon = () => (
  <svg className="w-13 h-13 text-[#79c842] shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10" />
    <path d="m9 12 2 2 4-4" />
  </svg>
);

const CarMOTIcon = () => (
  <svg className="w-13 h-13 text-[#79c842] shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2" />
    <circle cx="7" cy="17" r="2" />
    <circle cx="17" cy="17" r="2" />
  </svg>
);

export default function WhyChooseUsSection() {
  return (
    <section id="why-choose-us" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="mb-14">
          <h2 id="why-choose-us-title" className="text-3xl md:text-4xl font-semibold font-display text-black tracking-normal">
            Why Choose Us?
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-12 gap-y-10" id="why-choose-us-grid">
          
          <div className="flex flex-col items-start text-left space-y-2">
            <NoCreditCheckIcon />
            <div className="space-y-2 mt-1">
              <h4 className="text-[17px] font-normal text-black/70 tracking-tight">
                No credit check
              </h4>
              <p className="text-[13.5px] text-black leading-relaxed ">
                Eliminates credit barriers, making it easier and faster to rent or purchase vehicles.
              </p>
            </div>
          </div>

          <div className="flex flex-col items-start text-left space-y-2">
            <UpgradeIcon />
            <div className="space-y-2 mt-1">
              <h4 className="text-[17px] font-normal text-black/70 tracking-tight">
                Option to upgrade
              </h4>
              <p className="text-[13.5px] text-black leading-relaxed font-medium">
                Provides the flexibility to choose a newer vehicle as your needs or preferences change.
              </p>
            </div>
          </div>

          <div className="flex flex-col items-start text-left space-y-2">
            <QuickSimpleIcon />
            <div className="space-y-2 mt-1">
              <h4 className="text-[17px] font-normal text-black/70 tracking-tight">
                Quick and simple
              </h4>
              <p className="text-[13.5px] text-black leading-relaxed font-medium">
                Enjoy fast, hassle-free processes to get you on the road sooner.
              </p>
            </div>
          </div>

          <div className="flex flex-col items-start text-left space-y-2">
            <CarMOTIcon />
            <div className="space-y-2 mt-1">
              <h4 className="text-[17px] font-normal text-black/70 tracking-tight">
                Vehicles have Tax and MOT
              </h4>
              <p className="text-[13.5px] text-black leading-relaxed font-medium">
                Vehicles come with Tax and MOT to ensure legal compliance, safety, and peace of mind.
              </p>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
