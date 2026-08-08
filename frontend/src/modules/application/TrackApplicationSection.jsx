import React, { useState } from 'react';
import { Check, Shield, Car, User, CircleDollarSign } from 'lucide-react';

export default function TrackApplicationSection({ onBack }) {
  const [refNumber, setRefNumber] = useState('');

  const steps = [
    {
      id: 1,
      title: 'Documents submitted',
      description: 'To complete your application, please upload clear and legible copies of your passport.',
      status: 'completed',
      icon: <Check className="w-6 h-6 sm:w-7 sm:h-7 text-white stroke-[3]" />
    },
    {
      id: 2,
      title: 'Under review',
      description: 'To complete your application, please upload clear and legible copies of your passport.',
      status: 'completed',
      icon: <Check className="w-6 h-6 sm:w-7 sm:h-7 text-white stroke-[3]" />
    },
    {
      id: 3,
      title: 'Approved',
      description: 'To complete your application, please upload clear and legible copies of your passport.',
      status: 'completed',
      icon: <Check className="w-6 h-6 sm:w-7 sm:h-7 text-white stroke-[3]" />
    },
    {
      id: 4,
      title: 'Deposit paid',
      description: 'To complete your application, please upload clear and legible copies of your passport.',
      status: 'pending',
      icon: <CircleDollarSign className="w-6 h-6 sm:w-7 sm:h-7 text-[#8e89bd]" />
    },
    {
      id: 5,
      title: 'Insurance paid',
      description: 'To complete your application, please upload clear and legible copies of your passport.',
      status: 'pending',
      icon: <Shield className="w-6 h-6 sm:w-7 sm:h-7 text-[#8e89bd]" />
    },
    {
      id: 6,
      title: 'Vehicle ready',
      description: 'To complete your application, please upload clear and legible copies of your passport.',
      status: 'pending',
      icon: <Car className="w-6 h-6 sm:w-7 sm:h-7 text-[#8e89bd]" />
    },
    {
      id: 7,
      title: 'Collection scheduled',
      description: 'To complete your application, please upload clear and legible copies of your passport.',
      status: 'pending',
      icon: <User className="w-6 h-6 sm:w-7 sm:h-7 text-[#8e89bd]" />
    }
  ];

  return (
    <div id="track-application-page" className="bg-white min-h-screen flex flex-col font-sans select-none text-[#1f3e78]">
      
      {/* Top Green Hero Banner */}
      <div 
        className="w-full pt-28 sm:pt-36 pb-10 sm:pb-14 bg-[#83c639] bg-cover bg-center bg-no-repeat shadow-xs"
        style={{ backgroundImage: "url('https://rent2-buy-images.vercel.app/section-bg%20(1).png')" }}
      >
        <div className="max-w-6xl mx-auto px-6 sm:px-12 md:px-16 text-left">
          <h1 className="text-3xl sm:text-4xl md:text-[52px] font-black text-[#0b121b] tracking-tight mt-2 sm:mt-4">
            Track your application
          </h1>
        </div>
      </div>

      {/* Main Content Container */}
      <main className="flex-1 max-w-3xl w-full mx-auto px-4 sm:px-8 py-6 sm:py-10 bg-white">
        
        <h2 className="text-2xl sm:text-3xl font-extrabold text-[#1f3e78] tracking-tight text-center mb-6">
          Current status of your application
        </h2>

        {/* Reference Number Card */}
        <div className="bg-[#f6f4ff] border border-[#e0dcfe] rounded-2xl p-6 sm:p-8 max-w-lg mx-auto shadow-2xs">
          <label className="block text-[#1f3e78] text-sm sm:text-base font-bold mb-2.5 text-left">
            Reference number
          </label>
          <input
            type="text"
            value={refNumber}
            onChange={(e) => setRefNumber(e.target.value)}
            placeholder=""
            className="w-full bg-white border border-slate-300 focus:border-[#1f3e78] focus:ring-1 focus:ring-[#1f3e78]/20 rounded-xl h-12 px-4 text-[#1f3e78] text-sm sm:text-base font-semibold outline-none transition-all"
          />
        </div>

        {/* Status Timeline Card */}
        <div className="bg-[#f6f4ff] border border-[#e0dcfe] rounded-2xl p-6 sm:p-8 max-w-lg mx-auto mt-6 shadow-2xs">
          
          <div className="relative pl-1">
            <div className="space-y-11 sm:space-y-12 relative">
              {steps.map((step, index) => {
                const isCompleted = step.status === 'completed';
                const nextStep = steps[index + 1];
                const showLine = index < steps.length - 1;

                return (
                  <div key={step.id} className="relative flex items-start gap-5 sm:gap-6 text-left">
                    
                    {/* Vertical Connector Line Segment */}
                    {showLine && (
                      <div 
                        className={`absolute left-[21px] sm:left-[23px] top-[44px] sm:top-[48px] bottom-[-44px] sm:bottom-[-48px] w-[3px] ${
                          isCompleted && nextStep?.status === 'completed' 
                            ? 'bg-[#28b825]' 
                            : isCompleted
                            ? 'bg-[#28b825]'
                            : 'bg-[#d8d4ec]'
                        }`}
                      />
                    )}

                    {/* Circle Icon */}
                    <div
                      className={`relative z-10 w-11 h-11 sm:w-12 sm:h-12 rounded-full flex items-center justify-center shrink-0 shadow-2xs ${
                        isCompleted
                          ? 'bg-[#28b825] text-white'
                          : 'bg-[#e2dfef] border border-[#d3cef0]'
                      }`}
                    >
                      {step.icon}
                    </div>

                    {/* Step Title & Description */}
                    <div className="pt-0.5 ml-1 sm:ml-2">
                      <h3 className="text-[#1f3e78] font-bold text-sm sm:text-base leading-snug mb-1">
                        {step.title}
                      </h3>
                      <p className="text-[#1f3e78]/80 text-xs sm:text-sm leading-normal font-normal">
                        {step.description}
                      </p>
                    </div>

                  </div>
                );
              })}
            </div>

          </div>

        </div>

      </main>

      {/* Bottom Light Purple Shadow / Gradient Section with Back Button */}
      <div className="w-full bg-gradient-to-b from-[#ece7fb] via-[#ffffff] to-[#ffffff] pt-8 pb-12 text-center shadow-[inset_0_12px_24px_-8px_rgba(180,165,240,0.35)] flex justify-center items-center mt-auto">
        <button
          type="button"
          onClick={onBack}
          className="border-2 border-[#1f3e78] text-[#1f3e78] font-bold text-xs sm:text-sm px-7 py-1.5 rounded-full hover:bg-[#1f3e78] hover:text-white transition-all cursor-pointer bg-white/80 shadow-xs"
        >
          Back
        </button>
      </div>

    </div>
  );
}