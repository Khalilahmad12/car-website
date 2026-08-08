import React from 'react';
import StartApplicationSection from '../modules/application/StartApplicationSection';
import Header from '../modules/layout/Header';
import Footer from '../modules/layout/Footer';

export default function StartApplicationPage({
  onBack,
  onSignInClick,
  onSuccess,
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
  onTermsClick
}) {
  return (
    <div className="bg-[#83c639] min-h-screen flex flex-col select-none">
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
        currentView="application"
      />
      <main className="flex-1">
        <StartApplicationSection
          onBack={onBack}
          onSignInClick={onSignInClick}
          onSuccess={onSuccess}
        />
      </main>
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
