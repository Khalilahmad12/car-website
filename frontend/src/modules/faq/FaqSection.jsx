import React from 'react';

export default function FaqSection({ onBack }) {
  const faqs = [
    {
      question: "What is a rent-to-buy car scheme?",
      answer: "A rent-to-buy car scheme allows you to rent a vehicle for a fixed period with the option to purchase it at the end of the agreement. It's a flexible way to drive a car now and own it later."
    },
    {
      question: "How does the scheme work?",
      answer: "You rent the car monthly, making regular payments that typically include rental and some portion of the eventual purchase price. After the agreed rental period, you have the option to buy the car outright."
    },
    {
      question: "What are the benefits of rent-to-buy?",
      bullets: [
        "Flexible payment options",
        "Opportunity to own a car without a large upfront payment",
        "Test the car before committing to purchase",
        "Easier approval process compared to traditional financing"
      ]
    },
    {
      question: "What types of cars are available?",
      answer: "We offer a wide range of vehicles, from compact cars to SUVs, to suit your needs and preferences."
    },
    {
      question: "What are the eligibility requirements?",
      answer: "Eligibility may vary, but generally, you need to be of legal driving age, have a valid driver's license, and meet our credit criteria. Specific requirements are detailed during the application process."
    },
    {
      question: "Can I return the car before the end of the agreement?",
      answer: "Early termination policies vary. Please contact our support team to discuss your options if you wish to return the vehicle before the end of the contract."
    },
    {
      question: "What happens if I miss a payment?",
      answer: "Missing payments can affect your ability to purchase the vehicle and may lead to additional charges or penalties. We recommend contacting us immediately if you encounter payment difficulties."
    },
    {
      question: "Is there a down payment?",
      answer: "The scheme requires a small initial deposit. Specific details will be provided during your application."
    },
    {
      question: "Can I upgrade or change the vehicle during the rental period?",
      answer: "Depending on your agreement, upgrading or switching vehicles may be possible. Please speak with our team for options."
    },
    {
      question: "How do I purchase the car at the end of the scheme?",
      answer: "You can exercise your option to buy by paying the remaining balance as outlined in your contract. We'll guide you through the process when the time comes."
    },
    {
      question: "Have more questions?",
      answer: "Feel free to contact our customer support team for personalised assistance."
    }
  ];

  return (
    <div id="faq-page" className="bg-white min-h-screen flex flex-col font-sans text-[#1e293b]">
      
      {/* Top Green Hero Banner */}
      <div 
        className="w-full pt-32 sm:pt-36 md:pt-40 pb-14 sm:pb-18 bg-[#82c638] bg-cover bg-center bg-no-repeat shadow-xs"
        style={{ backgroundImage: "url('https://rent2-buy-images.vercel.app/section-bg%20(1).png')" }}
      >
        <div className="max-w-5xl mx-auto px-6 mt-5 sm:px-10 text-left">
          <h1 className="text-3xl sm:text-4xl md:text-[55px] font-black text-black tracking-tight leading-tight">
            Frequently Asked Questions
          </h1>
        </div>
      </div>

      {/* Main Content Area */}
      <main className="flex-1 max-w-4xl w-full mx-auto px-6 sm:px-10 py-10 md:py-14 bg-white text-left">
        
        <h2 className="text-2xl sm:text-[28px] font-bold text-[#1f3f79] tracking-tight mb-8 leading-snug">
          Some common questions about our rent-to-buy car scheme.
        </h2>

        <div className="space-y-6">
          {faqs.map((faq, index) => (
            <div key={index} className="space-y-1.5">
              <h3 className="font-bold text-[#1f3f79] text-base sm:text-[17px] leading-snug">
                {faq.question}
              </h3>

              {faq.answer && (
                <p className="text-[#1f3f79] text-sm sm:text-[17px] font-normal leading-relaxed">
                  {faq.answer}
                </p>
              )}

              {faq.bullets && (
                <ul className="list-disc pl-5 space-y-1 text-[#1f3f79] text-sm sm:text-[15px] font-normal leading-relaxed">
                  {faq.bullets.map((bullet, idx) => (
                    <li key={idx}>{bullet}</li>
                  ))}
                </ul>
              )}
            </div>
          ))}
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