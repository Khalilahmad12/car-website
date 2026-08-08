import React from 'react';
import YourAccountSection from '../modules/account/YourAccountSection';
import Header from '../modules/layout/Header';
import Footer from '../modules/layout/Footer';

export default function AccountPage({
  onBack,
  onCreateAccountClick,
  onPaymentClick,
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
  initialTab,
  onLoginSuccess,
  onSignOut
}) {
  return (
    <div className="bg-[#83c639] min-h-screen flex flex-col">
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
      <main className="flex-1">
        <YourAccountSection
          onBack={onBack}
          onCreateAccountClick={onCreateAccountClick}
          onPaymentClick={onPaymentClick}
          isLoggedIn={isLoggedIn}
          currentUser={currentUser}
          initialTab={initialTab}
          onLoginSuccess={onLoginSuccess}
          onSignOut={onSignOut || onLogoutClick}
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
