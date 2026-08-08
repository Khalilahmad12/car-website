import React, { useEffect } from 'react';
import FaqSection from '../modules/faq/FaqSection';
import Header from '../modules/layout/Header';
import Footer from '../modules/layout/Footer';

export default function FaqPage({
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
  onMessageUsClick,
  currentView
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
        currentView={currentView || 'faq'}
      />
      <main className="flex-1">
        <FaqSection onBack={onBack} />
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
