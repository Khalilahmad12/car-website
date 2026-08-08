import React from 'react';
import Header from '../modules/layout/Header';
import Footer from '../modules/layout/Footer';
import CarDetailSection from '../modules/car-detail/CarDetailSection';
import { CARS_DATA } from '../data';

export default function BrowseCarsPage({
  cars,
  selectedCar,
  onGoToHomeCars,
  onBack,
  onApply,
  onHomeClick,
  onSearchClick,
  onFAQClick,
  onEnquiriesClick,
  enquiriesCount,
  onPaymentClick,
  onAccountClick,
  onProfileClick,
  onDashboardClick,
  onAdminClick,
  onLogoutClick,
  isLoggedIn,
  currentUser,
  userRole,
  onApplicationClick,
  onTrackApplicationClick,
  onCookiePolicyClick,
  onPrivacyPolicyClick,
  onTermsClick,
  onContactClick,
  onMessageUsClick,
  currentView
}) {
  const activeCar = selectedCar || (cars && cars.length > 0 ? cars[0] : CARS_DATA[0]);

  return (
    <div id="browse-cars-page" className="bg-[#83c639] min-h-screen flex flex-col">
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
        currentView="browse"
      />

      <main className="flex-1">
        <CarDetailSection
          car={activeCar}
          onBack={onBack}
          onApply={onApply || onApplicationClick}
        />
      </main>

      <Footer
        onContactClick={onContactClick}
        onMessageUsClick={onMessageUsClick}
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
