import React, { useState } from 'react';
import Header from '../modules/layout/Header';
import Footer from '../modules/layout/Footer';

export default function MyAccountPage({
  onBack,
  onHomeClick,
  onSearchClick,
  onFAQClick,
  onEnquiriesClick,
  enquiriesCount,
  onApplicationClick,
  onTrackApplicationClick,
  onCookiePolicyClick,
  onPrivacyPolicyClick,
  onTermsClick,
  onAccountClick,
  onProfileClick,
  onDashboardClick,
  onAdminClick,
  onLogoutClick,
  isLoggedIn,
  currentUser,
  userRole,
  currentView,
  onPaymentClick
}) {
  const [activeTab, setActiveTab] = useState(0);

  const tabs = [
    {
      id: 0,
      label: 'View your current rental agreement',
      paragraphs: [
        'Welcome to your personalized rental agreement overview. This document outlines the key details of your rent-to-buy scheme, including your obligations and options throughout the rental period. Please review this information carefully.',
        'Your rental agreement includes details such as the vehicle you have selected, the rental term, monthly payment amount, and the conditions for exercising your purchase option at the end of the agreement. It also specifies your responsibilities regarding vehicle maintenance, insurance, and timely payments.',
        'By entering into this agreement, you agree to adhere to all terms outlined, including maintaining the vehicle in good condition, making payments on schedule, and complying with legal and safety requirements.',
        'You will receive periodic updates about your rental status, upcoming payments, and any actions needed to exercise your purchase option. If you have any questions or need to make changes to your agreement, our customer support team is here to assist.',
        'Thank you for choosing our rent-to-buy scheme. We look forward to helping you drive and own your new vehicle.'
      ]
    },
    {
      id: 1,
      label: 'Track your payment history.',
      paragraphs: [
        'Track your payment history easily and transparently. View all past rental installment payments, scheduled upcoming Direct Debits, and processed transaction receipts.',
        'Keeping track of your rent-to-buy payments ensures you stay on path toward full vehicle ownership at the end of your rental term.',
        'If you need official PDF payment receipts or annual statements, you can view and download your payment history records at any time.'
      ]
    },
    {
      id: 2,
      label: 'Update your personal information.',
      paragraphs: [
        'Keep your personal information and contact preferences up to date to ensure seamless communication and accurate vehicle documentation.',
        'You can update your residential address, primary phone numbers, email address, and emergency contact details here.',
        'Accurate personal details ensure that all legal agreements, DVLA registrations, and insurance documents remain valid.'
      ]
    },
    {
      id: 3,
      label: 'Download or view copies of your rental agreements, invoices, and other important documents.',
      paragraphs: [
        'Access your digital document library anytime. Download signed copies of your master rental agreement, monthly VAT invoices, and vehicle insurance certificates.',
        'All uploaded compliance documents, driving license checks, and proof of address records are securely archived in your account for easy reference.',
        'If you require paper copies or official document duplicates for legal or registration purposes, please contact our customer support team.'
      ]
    },
    {
      id: 4,
      label: 'Making Payments.',
      paragraphs: [
        'We offer flexible and secure payment methods for your rent-to-buy agreement.',
        'Your default payment method is automated Direct Debit, ensuring your payments are always submitted on time without hassle.',
        'You can also make instant online payments using credit or debit cards, update your bank card details, or schedule advance payments through our secure gateway.'
      ]
    },
    {
      id: 5,
      label: 'Manage Your Vehicle.',
      paragraphs: [
        'Overview and active management for your rented vehicle. Monitor annual mileage limits, scheduled maintenance, and MOT inspection dates.',
        'All vehicles in our rent-to-buy program include comprehensive warranty support, breakdown cover, and routine service scheduling.',
        'If your vehicle requires servicing or repairs, you can book an appointment at an authorized service partner near you.'
      ]
    },
    {
      id: 6,
      label: 'End of Rental & Purchase Options.',
      paragraphs: [
        'Explore your options when approaching the conclusion of your rental term.',
        'Under our Rent-to-Buy scheme, upon completing all monthly payments, you hold the guaranteed right to purchase and transfer 100% full ownership of the vehicle for just £1.00.',
        'Alternatively, you may choose to upgrade to a brand-new vehicle model or return the vehicle in accordance with our return terms.'
      ]
    },
    {
      id: 7,
      label: 'Support & Assistance.',
      paragraphs: [
        'Our dedicated customer care team is available to assist you with any inquiries or issues regarding your vehicle or account.',
        'Submit a support ticket, request a callback from an account manager, or consult our comprehensive FAQ knowledge base.',
        'We are committed to delivering exceptional support throughout your entire rent-to-buy journey.'
      ]
    },
    {
      id: 8,
      label: 'Secure & Confidential.',
      paragraphs: [
        'Your privacy and security are our top priorities. All personal data, financial transactions, and documents are encrypted using enterprise 256-bit SSL protection.',
        'We strictly adhere to UK GDPR guidelines and privacy regulations to ensure your confidential details remain safe.',
        'Your personal details are stored securely and are never shared with unauthorized third parties.'
      ]
    }
  ];

  return (
    <div className="bg-white min-h-screen flex flex-col font-sans text-[#1e293b]">
      {/* Top Header */}
      <Header
        onHomeClick={onHomeClick}
        onSearchClick={onSearchClick}
        onFAQClick={onFAQClick}
        onEnquiriesClick={onEnquiriesClick}
        enquiriesCount={enquiriesCount}
        onTrackApplicationClick={onTrackApplicationClick}
        onApplicationClick={onApplicationClick}
        onPaymentClick={onPaymentClick}
        onAccountClick={onAccountClick}
        onProfileClick={onProfileClick}
        onDashboardClick={onDashboardClick}
        onAdminClick={onAdminClick}
        onLogoutClick={onLogoutClick}
        isLoggedIn={isLoggedIn}
        currentUser={currentUser}
        userRole={userRole}
        currentView={currentView}
      />

      {/* Top Green Hero Banner */}
      <div
        className="w-full pt-28 sm:pt-36 pb-12 sm:pb-16 bg-[#83c639] bg-cover bg-center bg-no-repeat shadow-xs"
        style={{ backgroundImage: "url('https://rent2-buy-images.vercel.app/section-bg%20(1).png')" }}
      >
        <div className="max-w-6xl mx-auto px-6 sm:px-12 md:px-16 text-left">
          <h1 className="text-4xl sm:text-5xl md:text-[54px] font-black text-[#0b121b] tracking-tight">
            Your account
          </h1>
        </div>
      </div>

      {/* Main Account Section */}
      <main className="flex-1 w-full bg-white py-12 md:py-16 px-6 sm:px-12 md:px-16 max-w-6xl mx-auto">
        <h2 className="text-xl sm:text-2xl md:text-[26px] font-bold text-[#1e293b] mb-8 text-left">
          Overview of your account
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 items-start text-left">
          
          {/* Left Column - Navigation Links List */}
          <div className="md:col-span-5 space-y-4">
            {tabs.map((tab) => {
              const isSelected = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  type="button"
                  className={`block text-left text-sm sm:text-[15px] font-medium leading-snug transition-colors cursor-pointer w-full focus:outline-none ${
                    isSelected
                      ? 'text-[#8cc63f] font-semibold'
                      : 'text-[#1e293b] hover:text-[#8cc63f]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          {/* Right Column - Active Content Paragraphs */}
          <div className="md:col-span-7 space-y-5 text-sm sm:text-[15px] leading-relaxed text-[#1e293b] font-normal">
            {tabs[activeTab]?.paragraphs.map((paragraph, index) => (
              <p key={index} className="text-[#1e293b] leading-relaxed">
                {paragraph}
              </p>
            ))}
          </div>

        </div>
      </main>

      {/* Bottom Light Purple Shadow/Gradient Section with Back Button */}
      <div className="w-full bg-gradient-to-b from-[#ece7fb] via-[#ffffff] to-[#ffffff] pt-12 pb-16 text-center shadow-[inset_0_12px_24px_-8px_rgba(180,165,240,0.35)] flex justify-center items-center">
        <button
          type="button"
          onClick={onBack}
          className="border border-[#2f4d7e] text-[#2f4d7e] font-semibold text-sm px-8 py-1.5 rounded-full hover:bg-[#2f4d7e] hover:text-white transition-all cursor-pointer bg-white/70 shadow-sm"
        >
          Back
        </button>
      </div>

      {/* Footer */}
      <Footer
        onPaymentClick={onPaymentClick}
        onAccountClick={onAccountClick}
        onApplicationClick={onApplicationClick}
        onTrackApplicationClick={onTrackApplicationClick}
        onCookiePolicyClick={onCookiePolicyClick}
        onPrivacyPolicyClick={onPrivacyPolicyClick}
        onTermsClick={onTermsClick}
      />
    </div>
  );
}
