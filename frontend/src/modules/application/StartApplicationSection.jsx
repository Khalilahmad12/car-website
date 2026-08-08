import React, { useState } from 'react';
import { UploadCloud, CheckCircle2 } from 'lucide-react';

export default function StartApplicationSection({
  onBack,
  onSignInClick,
  onSuccess
}) {
  const [firstName, setFirstName] = useState('Simon');
  const [lastName, setLastName] = useState('Burns');
  
  const [files, setFiles] = useState({});
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleFileChange = (key, e) => {
    if (e.target.files && e.target.files[0]) {
      setFiles((prev) => ({ ...prev, [key]: e.target.files[0] }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitted(true);
    if (onSuccess) {
      setTimeout(() => {
        onSuccess();
      }, 2500);
    }
  };

  return (
    <div id="start-application-page" className="bg-white min-h-screen flex flex-col font-sans select-none text-[#1e293b]">
      
      {/* Top Green Hero Banner */}
      <div 
        className="w-full pt-28 sm:pt-36 pb-10 sm:pb-14 bg-[#83c639] bg-cover bg-center bg-no-repeat shadow-xs"
        style={{ backgroundImage: "url('https://rent2-buy-images.vercel.app/section-bg%20(1).png')" }}
      >
        <div className="max-w-6xl mx-auto px-6 sm:px-12 md:px-16 text-left">
          <h1 className="text-3xl sm:text-4xl md:text-[50px] font-extrabold text-[#1f3f79] tracking-tight">
            Start your application
          </h1>
        </div>
      </div>

      {/* Sign in to save progress bar */}
      <div className="w-full bg-white border-b border-slate-200/70 shadow-2xs py-4 px-6 sm:px-12 md:px-16">
        <div className="max-w-5xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <span className="text-[#1f3f79] font-bold text-xl sm:text-2xl tracking-tight">
            Sign in to save progress
          </span>
          <button
            type="button"
            onClick={onSignInClick}
            className="bg-[#60ce08] hover:bg-[#52b405] text-white font-bold text-base sm:text-lg px-12 py-2.5 rounded-full shadow-xs transition-all cursor-pointer text-center min-w-[180px]"
          >
            Sign in
          </button>
        </div>
      </div>

      {/* Decorative Green Transition Band */}
      <div 
        className="w-full h-8 sm:h-10 bg-[#83c639] bg-cover bg-center bg-no-repeat opacity-95"
        style={{ backgroundImage: "url('https://rent2-buy-images.vercel.app/section-bg%20(1).png')" }}
      />

      {/* Main Content Area */}
      <main className="flex-1 max-w-5xl w-full mx-auto px-6 sm:px-12 md:px-16 py-10 md:pb-14 bg-white">
        {isSubmitted ? (
          <div className="text-center py-12 space-y-4">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-[#60ce08]/20 text-[#60ce08] mb-2">
              <CheckCircle2 className="w-10 h-10 text-[#60ce08]" />
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#1f3f79]">
              Application Submitted Successfully!
            </h2>
            <p className="text-slate-600 max-w-lg mx-auto font-medium text-sm sm:text-base">
              Thank you, {firstName}! We have received your details and uploaded documents. Our team will review your application and contact you shortly.
            </p>
            <div className="pt-4">
              <button
                type="button"
                onClick={onBack}
                className="bg-[#60ce08] hover:bg-[#52b405] text-white font-bold text-sm px-8 py-2.5 rounded-full shadow-2xs transition-all cursor-pointer"
              >
                Return to Home
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-10">
            
            {/* Complete your details Section */}
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#1f3f79] tracking-tight mb-12 text-left">
                Complete your details
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10  text-left">
                <div>
                  <label className="text-sm sm:text-base font-semibold text-[#1f3f79] mb-2 block">
                    First name
                  </label>
                  <input
                    type="text"
                    value={firstName}
                    onChange={(e) => setFirstName(e.target.value)}
                    className="w-full border border-[#1f3f79]/35 rounded-xl h-12 px-4 text-[#1f3f79] text-base sm:text-lg bg-white focus:outline-none focus:border-[#1f3f79] focus:ring-1 focus:ring-[#1f3f79] transition-all"
                    required
                  />
                </div>

                <div>
                  <label className="text-sm sm:text-base font-semibold text-[#1f3f79] mb-2 block">
                    Last name
                  </label>
                  <input
                    type="text"
                    value={lastName}
                    onChange={(e) => setLastName(e.target.value)}
                    className="w-full border border-[#1f3f79]/35 rounded-xl h-12 px-4 text-[#1f3f79] text-base sm:text-lg bg-white focus:outline-none focus:border-[#1f3f79] focus:ring-1 focus:ring-[#1f3f79] transition-all"
                    required
                  />
                </div>
              </div>
            </div>

            {/* Submit your documents Section */}
            <div className="pt-2">
              <h2 className="text-2xl sm:text-3xl font-bold text-[#1f3f79] tracking-tight mb-6 text-left">
                Submit your documents
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-x-14 gap-y-6 text-left">
                
                {/* Passport ID page */}
                <div className="bg-[#f4f2ff] border border-[#77738cc5] rounded-2xl py-4 px-20 shadow-2xs">
                  <div>
                    <h3 className="text-[#1f3f79] text-sm text-left font-bold mb-2">
                      Passport ID page
                    </h3>
                    <p className="text-[#1f3f79]/80 text-[12px] leading-[18px] font-normal mb-6">
                      To complete your application, please upload clear and legible copies of your passport. Ensure that all details are visible and the document is in good condition.
                    </p>
                  </div>

                  <div className="flex justify-center items-center">
                    <label className="w-full py-2 rounded-lg  bg-white border border-[#1f3f79]/30 shadow-2xs text-[#1f3f79] font-medium text-xs sm:text-xs rounded inline-flex items-center justify-center gap-2 hover:bg-slate-50 transition-colors cursor-pointer active:scale-95">
                      <UploadCloud className="w-4 h-4 text-[#1f3f79]" />
                      <span>{files.passport ? files.passport.name : 'Click to upload'}</span>
                      <input
                        type="file"
                        accept="image/*,.pdf"
                        onChange={(e) => handleFileChange('passport', e)}
                        className="hidden"
                      />
                    </label>
                  </div>
                </div>

                {/* Last bank statement or utility bill */}
                <div className="bg-[#f4f2ff] border border-[#77738cc5] rounded-2xl py-4 px-20 shadow-2xs">
                  <div>
                    <h3 className="text-[#1f3f79] text-sm text-left font-bold mb-2">
                      Last bank statement or utility bill
                    </h3>
                    <p className="text-[#1f3f79]/80 text-[12px] leading-[18px] font-normal mb-6">
                      Please submit a clear copy of your last bank statement or utility bill. Ensure that the document is recent (within the last three months) and all details are visible.
                    </p>
                  </div>

                  <div className="flex justify-center items-center">
                    <label className="w-full py-2 rounded-lg  bg-white border border-[#1f3f79]/30 shadow-2xs text-[#1f3f79] font-medium text-xs sm:text-xs rounded inline-flex items-center justify-center gap-2 hover:bg-slate-50 transition-colors cursor-pointer active:scale-95">
                      <UploadCloud className="w-4 h-4 text-[#1f3f79]" />
                      <span>{files.bankStatement ? files.bankStatement.name : 'Click to upload'}</span>
                      <input
                        type="file"
                        accept="image/*,.pdf"
                        onChange={(e) => handleFileChange('bankStatement', e)}
                        className="hidden"
                      />
                    </label>
                  </div>
                </div>

                {/* Driving license front */}
                <div className="bg-[#f4f2ff] border border-[#77738cc5] rounded-2xl py-4 px-20 shadow-2xs">
                  <div>
                    <h3 className="text-[#1f3f79] text-sm text-left font-bold mb-2">
                      Driving license front
                    </h3>
                    <p className="text-[#1f3f79]/80 text-[12px] leading-[18px] font-normal mb-6">
                      Please upload a clear, legible image of the front side of your driving license. Ensure that all details are visible and not obscured. Accepted formats include JPEG, PNG, or PDF.
                    </p>
                  </div>

                  <div className="flex justify-center items-center">
                    <label className="w-full py-2 rounded-lg  bg-white border border-[#1f3f79]/30 shadow-2xs text-[#1f3f79] font-medium text-xs sm:text-xs rounded inline-flex items-center justify-center gap-2 hover:bg-slate-50 transition-colors cursor-pointer active:scale-95">
                      <UploadCloud className="w-4 h-4 text-[#1f3f79]" />
                      <span>{files.licenseFront ? files.licenseFront.name : 'Click to upload'}</span>
                      <input
                        type="file"
                        accept="image/*,.pdf"
                        onChange={(e) => handleFileChange('licenseFront', e)}
                        className="hidden"
                      />
                    </label>
                  </div>
                </div>

                {/* Driving license back */}
                <div className="bg-[#f4f2ff] border border-[#77738cc5] rounded-2xl py-4 px-20 shadow-2xs">
                  <div>
                    <h3 className="text-[#1f3f79] text-sm text-left font-bold  mb-2">
                      Driving license back
                    </h3>
                    <p className="text-[#1f3f79]/80 text-[12px] leading-[18px] font-normal mb-6">
                      Please upload a clear, legible image of the back side of your driving license. Ensure that all details are visible and not obscured. Accepted formats include JPEG, PNG, or PDF.
                    </p>
                  </div>

                  <div className="flex justify-center items-center">
                    <label className="w-full py-2 rounded-lg  bg-white border border-[#1f3f79]/30 shadow-2xs text-[#1f3f79] font-medium text-xs sm:text-xs rounded inline-flex items-center justify-center gap-2 hover:bg-slate-50 transition-colors cursor-pointer active:scale-95">
                      <UploadCloud className="w-4 h-4 text-[#1f3f79]" />
                      <span>{files.licenseBack ? files.licenseBack.name : 'Click to upload'}</span>
                      <input
                        type="file"
                        accept="image/*,.pdf"
                        onChange={(e) => handleFileChange('licenseBack', e)}
                        className="hidden"
                      />
                    </label>
                  </div>
                </div>

              </div>
            </div>

            {/* Submit Button */}
            <div className="flex justify-center pt-4">
              <button
                type="submit"
                className="bg-[#52b405] hover:bg-[#52b405] text-white font-[400] tracking-wider text-lg sm:text-2xl px-16 py-1 rounded-full shadow-md transition-all cursor-pointer text-center min-w-[260px] md:min-w-[320px] hover:scale-[1.01] active:scale-[0.99]"
              >
                Apply now
              </button>
            </div>

          </form>
        )}
      </main>

      {/* Bottom Light Purple Shadow / Gradient Section with Back Button */}
      <div className="w-full bg-gradient-to-b from-[#ece7fb] via-[#ffffff] to-[#ffffff] pt-12 pb-16 text-center shadow-[inset_0_12px_24px_-8px_rgba(180,165,240,0.35)] flex justify-center items-center mt-auto">
        <button
          type="button"
          onClick={onBack}
          className="border border-[#1f3f79] text-[#1f3f79] font-semibold text-sm px-8 py-1.5 rounded-full hover:bg-[#1f3f79] hover:text-white transition-all cursor-pointer bg-white/70 shadow-xs"
        >
          Back
        </button>
      </div>

    </div>
  );
}