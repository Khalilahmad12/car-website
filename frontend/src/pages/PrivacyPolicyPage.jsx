import React, { useEffect } from 'react';
import PrivacyPolicySection from '../modules/legal/PrivacyPolicySection';
import Header from '../modules/layout/Header';
import Footer from '../modules/layout/Footer';

export default function PrivacyPolicyPage({
  onBack,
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
  onMessageUsClick
}) {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="bg-white min-h-screen flex flex-col select-none">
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
        currentView="privacy-policy"
      />
      <main className="flex-1">
        <PrivacyPolicySection onBack={onBack} onTermsClick={onTermsClick} />
      </main>
      <Footer
        onPaymentClick={onPaymentClick}
        onAccountClick={onAccountClick}
        onApplicationClick={onApplicationClick}
        onTrackApplicationClick={onTrackApplicationClick}
        onCookiePolicyClick={onCookiePolicyClick}
        onPrivacyPolicyClick={onPrivacyPolicyClick}
        onTermsClick={onTermsClick}
        onContactClick={onContactClick}
        onMessageUsClick={onMessageUsClick}
      />
    </div>
  );
}

