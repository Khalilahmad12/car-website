import React, { useState } from 'react';
import Header from '../layout/Header';
import Footer from '../layout/Footer';

export default function MessageUsSection({ onBack, ...headerFooterNavProps }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name || !email || !message) return;
    setSubmitted(true);
  };

  return (
    <div id="message-us-page" className="bg-white min-h-screen flex flex-col font-sans select-none text-[#1e293b]">
      {/* Fixed Top Header */}
      <Header {...headerFooterNavProps} currentView="contact" />

      {/* Top Green Hero Banner */}
      <div 
        className="w-full pt-28 sm:pt-36 pb-12 sm:pb-16 bg-[#83c639] bg-cover bg-center bg-no-repeat shadow-xs"
        style={{ backgroundImage: "url('https://rent2-buy-images.vercel.app/section-bg%20(1).png')" }}
      >
        <div className="max-w-6xl mx-auto px-6 sm:px-12 md:px-16 text-left">
          <h1 className="text-4xl sm:text-5xl md:text-[54px] font-black text-[#0b121b] tracking-tight">
            Message us
          </h1>
        </div>
      </div>

      {/* Main Content Area */}
      <main className="flex-1 max-w-5xl w-full mx-auto px-6 sm:px-12 md:px-16 py-10 md:py-14 bg-white text-left">
        
        {/* Title & Subtitle */}
        <div className="mb-8">
          <h2 className="text-2xl sm:text-3xl font-bold text-[#213a69] tracking-tight mb-1.5">
            Get in touch
          </h2>
          <p className="text-[#213a69] text-xs sm:text-sm font-medium">
            Please complete the information below
          </p>
        </div>

        {submitted ? (
          <div className="bg-[#f6f4ff] border border-[#e0dcfe] rounded-2xl p-8 max-w-lg mx-auto text-center space-y-4 my-8">
            <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-[#83c639]/20 text-[#83c639]">
              <svg className="w-8 h-8 text-[#83c639]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <h3 className="text-xl font-bold text-[#213a69]">Message Sent Successfully!</h3>
            <p className="text-[#213a69] text-xs sm:text-sm font-medium leading-relaxed">
              Thank you for getting in touch. One of our customer service representatives will review your inquiry and reply to {email} shortly.
            </p>
            <button
              type="button"
              onClick={() => {
                setSubmitted(false);
                setMessage('');
                setSubject('');
              }}
              className="mt-2 bg-[#83c639] hover:bg-[#72b02f] text-white font-bold text-sm px-6 py-2.5 rounded-full shadow-xs transition-all cursor-pointer"
            >
              Send another message
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-8 items-start">
              
              {/* Left Column: Name, Email, Subject */}
              <div className="md:col-span-5 space-y-5">
                <div>
                  <label className="text-xs sm:text-sm font-medium text-[#213a69] mb-1.5 block">
                    Your name
                  </label>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full border border-slate-300/90 rounded-xl h-11 px-3.5 text-slate-800 text-sm bg-white focus:outline-none focus:border-[#213a69] transition-colors"
                    required
                  />
                </div>

                <div>
                  <label className="text-xs sm:text-sm font-medium text-[#213a69] mb-1.5 block">
                    Your email
                  </label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full border border-slate-300/90 rounded-xl h-11 px-3.5 text-slate-800 text-sm bg-white focus:outline-none focus:border-[#213a69] transition-colors"
                    required
                  />
                </div>

                <div>
                  <label className="text-xs sm:text-sm font-medium text-[#213a69] mb-1.5 block leading-tight">
                    The subject for your message
                  </label>
                  <input
                    type="text"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    className="w-full border border-slate-300/90 rounded-xl h-11 px-3.5 text-slate-800 text-sm bg-white focus:outline-none focus:border-[#213a69] transition-colors"
                  />
                </div>
              </div>

              {/* Right Column: Your message */}
              <div className="md:col-span-7">
                <label className="text-xs sm:text-sm font-medium text-[#213a69] mb-1.5 block">
                  Your message
                </label>
                <textarea
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  rows={8}
                  className="w-full border border-slate-300/90 rounded-xl p-3.5 text-slate-800 text-sm bg-white focus:outline-none focus:border-[#213a69] transition-colors h-[230px] sm:h-[250px] resize-none"
                  required
                />
              </div>

            </div>

            {/* Disclaimer and Submit */}
            <div className="pt-4 text-center space-y-4">
              <p className="text-[11px] sm:text-xs text-[#213a69] font-medium leading-normal max-w-md mx-auto">
                By continuing, you agree to our Terms of Service and Privacy Policy
              </p>

              <button
                type="submit"
                className="bg-[#83c639] hover:bg-[#72b02f] text-white font-extrabold text-base px-10 py-3 rounded-full shadow-md transition-all cursor-pointer min-w-[220px]"
              >
                Send message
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
          className="border border-[#2f4d7e] text-[#2f4d7e] font-semibold text-sm px-8 py-1.5 rounded-full hover:bg-[#2f4d7e] hover:text-white transition-all cursor-pointer bg-white/70 shadow-xs"
        >
          Back
        </button>
      </div>

      <Footer {...headerFooterNavProps} />
    </div>
  );
}
