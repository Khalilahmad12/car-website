import React from 'react';

export default function JourneyStepsSection() {
  return (
    <section id="journey" className="py-16 sm:py-24 bg-[#f3f2ff] select-none">
      <div className="max-w-6xl mx-auto px-6 sm:px-10 md:px-12">
        
        {/* Left-Aligned Title matching reference image */}
        <div className="mb-12 sm:mb-16">
          <h2 id="journey-title" className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#2f4d7e] tracking-tight">
            Your journey in 5 easy steps!
          </h2>
        </div>

        {/* 5 Steps Container */}
        <div className="relative w-full" id="journey-steps-container">
          
          {/* Connecting Line behind circles */}
          <div className="absolute top-[88px] sm:top-[85px] left-[7%] right-[7%] h-[5px] bg-[#2f4d7e] hidden md:block z-0" />

          {/* 5 Steps Grid */}
          <div className="grid grid-cols-1 md:grid-cols-5 gap-10 md:gap-5 relative z-10">
            
            {/* Step 1 */}
            <div className="flex flex-col items-center text-center">
              <span className="text-xl sm:text-xl font-bold text-[#2f4d7e] mb-4 sm:mb-5">
                Step 1
              </span>
              <div className="w-16 h-16 sm:w-[72px] sm:h-[72px] rounded-full bg-[#2f4d7e] flex items-center justify-center text-white shadow-md relative z-10 shrink-0">
                {/* Pound Sterling Graphic Icon */}
                <svg className="w-12 h-12 text-white fill-current" viewBox="0 0 24 24">
                  <path d="M17 18.5H7.5c-1.1 0-2-.9-2-2v-.5c0-1.7 1.3-3 3-3h3.5v-2H8c-.6 0-1-.4-1-1s.4-1 1-1h4V7.5C12 5.6 13.6 4 15.5 4c1.1 0 2.1.5 2.8 1.3.4.4.3 1.1-.1 1.5-.4.4-1.1.3-1.5-.1-.4-.4-.9-.7-1.2-.7-.8 0-1.5.7-1.5 1.5V9h3c.6 0 1 .4 1 1s-.4 1-1 1h-3v2h2.5c.6 0 1 .4 1 1s-.4 1-1 1H12c-.8 0-1.5.7-1.5 1.5v.5h5.5c.6 0 1 .4 1 1s-.4 1-1 1z"/>
                </svg>
              </div>
              <h4 className="mt-5 sm:mt-6 text-sm sm:text-[18px] font-extrabold text-[#2f4d7e] leading-snug tracking-normal max-w-[170px] min-h-[40px] flex items-center justify-center">
                Chose your budget
              </h4>
              <p className="mt-8 text-[11px] sm:text-[15px] font-medium text-[#3b5278] leading-relaxed max-w-[170px]">
                Flexible options to rent a vehicle that fits your budget.
              </p>
            </div>

            {/* Step 2 */}
            <div className="flex flex-col items-center text-center">
              <span className="text-xl sm:text-2xl font-bold text-[#2f4d7e] mb-4 sm:mb-5">
                Step 2
              </span>
              <div className="w-16 h-16 sm:w-[72px] sm:h-[72px] rounded-full bg-[#2f4d7e] flex items-center justify-center text-white shadow-md relative z-10 shrink-0">
                {/* Car Silhouette Icon */}
                <svg className="w-12 h-12 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.6-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-3.2-2.2-4.2C13.2 5.1 12 5 12 5H8c-1 0-1.8.6-2.2 1.5L4.2 10C3.3 10.3 2 11.2 2 13v3c0 .6.4 1 1 1h2"/>
                  <circle cx="7" cy="17" r="2" fill="currentColor"/>
                  <circle cx="17" cy="17" r="2" fill="currentColor"/>
                </svg>
              </div>
              <h4 className="mt-5 sm:mt-6 text-sm sm:text-[18px] font-extrabold text-[#2f4d7e] leading-snug tracking-normal max-w-[170px] min-h-[40px] flex items-center justify-center">
                Select your vehicle
              </h4>
              <p className="mt-7 text-[11px] sm:text-[15px] font-medium text-[#3b5278] leading-relaxed max-w-[170px]">
                Choose the perfect vehicle that fits your style and needs.
              </p>
            </div>

            {/* Step 3 */}
            <div className="flex flex-col items-center text-center">
              <span className="text-xl sm:text-2xl font-bold text-[#2f4d7e] mb-4 sm:mb-5">
                Step 3
              </span>
              <div className="w-16 h-16 sm:w-[72px] sm:h-[72px] rounded-full bg-[#2f4d7e] flex items-center justify-center text-white shadow-md relative z-10 shrink-0">
                {/* Clipboard with checkmark */}
                <svg className="w-12 h-12 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="5" y="4" width="14" height="17" rx="2" />
                  <path d="M9 2h6v4H9z" />
                  <path d="M9 13l2 2 4-4" strokeWidth="2.5" />
                </svg>
              </div>
              <h4 className="mt-5 sm:mt-6 text-sm sm:text-[18px] font-extrabold text-[#2f4d7e] leading-snug tracking-normal max-w-[170px] min-h-[40px] flex items-center justify-center">
                Complete your application
              </h4>
              <p className="mt-6 text-[11px] sm:text-[15px] font-medium text-[#3b5278] leading-relaxed max-w-[170px]">
                Simplify your process by completing your application quickly and easily.
              </p>
            </div>

            {/* Step 4 */}
            <div className="flex flex-col items-center text-center">
              <span className="text-xl sm:text-2xl font-bold text-[#2f4d7e] mb-4 sm:mb-5">
                Step 4
              </span>
              <div className="w-16 h-16 sm:w-[72px] sm:h-[72px] rounded-full bg-[#2f4d7e] flex items-center justify-center text-white shadow-md relative z-10 shrink-0">
                {/* Clock / Timer circle with checkmark */}
                <svg className="w-12 h-12 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="9" strokeDasharray="3 2" />
                  <path d="M8.5 12.5l2.5 2.5 4.5-5" strokeWidth="2.5" />
                </svg>
              </div>
              <h4 className="mt-5 sm:mt-6 text-sm sm:text-[17px] font-extrabold text-[#2f4d7e] leading-snug tracking-normal max-w-[170px] min-h-[40px] flex items-center justify-center">
                Upload your documents and await approval
              </h4>
              <p className="mt-5 text-[11px] sm:text-[15px] font-medium text-[#3b5278] leading-relaxed max-w-[170px]">
                Streamline your process by uploading your documents easily and receiving quick approval.
              </p>
            </div>

            {/* Step 5 */}
            <div className="flex flex-col items-center text-center">
              <span className="text-xl sm:text-2xl font-bold text-[#6bbd1c] mb-4 sm:mb-5">
                Step 5
              </span>
              <div className="w-16 h-16 sm:w-[72px] sm:h-[72px] rounded-full bg-[#6bbd1c] flex items-center justify-center text-white shadow-md relative z-10 shrink-0">
                {/* Keys on keyring */}
                <svg className="w-12 h-12 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="8" cy="15" r="3" />
                  <path d="M10 13l6-6" />
                  <path d="M14 9l1.5 1.5" />
                  <path d="M16 7l1.5 1.5" />
                  <circle cx="16" cy="8" r="3" />
                  <path d="M18 6l2.5-2.5" />
                  <path d="M19.5 4.5l1 1" />
                </svg>
              </div>
              <h4 className="mt-5 sm:mt-6 text-sm sm:text-[18px] font-extrabold text-[#2f4d7e] leading-snug tracking-normal max-w-[170px] min-h-[40px] flex items-center justify-center">
                Collect your car
              </h4>
              <p className="mt-5 text-[11px] sm:text-[15px] font-medium text-[#3b5278] leading-relaxed max-w-[170px]">
                Enjoy the convenience of your car whenever you're ready.
              </p>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}

