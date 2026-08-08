import React from 'react';
import Header from '../modules/layout/Header';
import Footer from '../modules/layout/Footer';
import HeroSection from '../modules/home/HeroSection';
import CarListSection from '../modules/home/CarListSection';
import JourneyStepsSection from '../modules/home/JourneyStepsSection';
import TestimonialsSection from '../modules/home/TestimonialsSection';
import WhyChooseUsSection from '../modules/home/WhyChooseUsSection';
import EnquiryModal from '../modules/home/EnquiryModal';
import MyEnquiriesList from '../modules/home/MyEnquiriesList';

export default function HomePage({
  budget,
  setBudget,
  carType,
  setCarType,
  cars,
  selectedCar,
  showEnquiryModal,
  showEnquiriesList,
  enquiries = [],
  onSearchSubmit,
  onEnquire,
  onResetFilters,
  onCloseEnquiryModal,
  onSubmitEnquiry,
  onCloseEnquiriesList,
  onDeleteEnquiry,
  onNavigate,
  isLoggedIn,
  currentUser,
  userRole,
  onHomeClick,
  onSearchClick,
  onFAQClick,
  onEnquiriesClick,
  onTrackApplicationClick,
  onApplicationClick,
  onPaymentClick,
  onAccountClick,
  onProfileClick,
  onDashboardClick,
  onAdminClick,
  onLogoutClick,
  onContactClick,
  onMessageUsClick,
  onCookiePolicyClick,
  onPrivacyPolicyClick,
  onTermsClick
}) {
  return (
    <div className="min-h-screen bg-white text-slate-800 flex flex-col font-sans selection:bg-emerald-100 selection:text-emerald-900">
      <Header
        onHomeClick={onHomeClick || (() => onNavigate('home'))}
        onSearchClick={onSearchClick || (() => onNavigate('browse'))}
        onFAQClick={onFAQClick || (() => onNavigate('faq'))}
        onEnquiriesClick={onEnquiriesClick || (() => onNavigate('account'))}
        enquiriesCount={enquiries.length}
        onTrackApplicationClick={onTrackApplicationClick || (() => onNavigate('track-application'))}
        onApplicationClick={onApplicationClick || (() => onNavigate('application'))}
        onPaymentClick={onPaymentClick || (() => onNavigate('payment'))}
        onAccountClick={onAccountClick}
        onProfileClick={onProfileClick}
        onDashboardClick={onDashboardClick}
        onAdminClick={onAdminClick}
        onLogoutClick={onLogoutClick}
        isLoggedIn={isLoggedIn}
        currentUser={currentUser}
        userRole={userRole}
        currentView="home"
      />

      <main className="flex-grow">
        <HeroSection
          budget={budget}
          setBudget={setBudget}
          carType={carType}
          setCarType={setCarType}
          onSearchSubmit={onSearchSubmit}
        />

        <CarListSection
          cars={cars}
          selectedType={carType}
          maxBudget={budget}
          onEnquire={onEnquire}
          onResetFilters={onResetFilters}
        />

        <JourneyStepsSection />
        <TestimonialsSection />
        <WhyChooseUsSection />
      </main>

      <Footer
        onContactClick={onContactClick || (() => onNavigate('contact'))}
        onMessageUsClick={onMessageUsClick || (() => onNavigate('message-us'))}
        onPaymentClick={onPaymentClick || (() => onNavigate('payment'))}
        onAccountClick={onAccountClick || (() => onNavigate('create-account'))}
        onApplicationClick={onApplicationClick || (() => onNavigate('application'))}
        onTrackApplicationClick={onTrackApplicationClick || (() => onNavigate('track-application'))}
        onCookiePolicyClick={onCookiePolicyClick || (() => onNavigate('cookie-policy'))}
        onPrivacyPolicyClick={onPrivacyPolicyClick || (() => onNavigate('privacy-policy'))}
        onTermsClick={onTermsClick || (() => onNavigate('terms'))}
      />

      {selectedCar && showEnquiryModal && (
        <EnquiryModal
          car={selectedCar}
          onClose={onCloseEnquiryModal}
          onSubmit={onSubmitEnquiry}
        />
      )}

      {showEnquiriesList && (
        <MyEnquiriesList
          enquiries={enquiries}
          onClose={onCloseEnquiriesList}
          onDelete={onDeleteEnquiry}
        />
      )}
    </div>
  );
}
