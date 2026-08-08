// src/modules/layout/Header.jsx
import React, { useState, useRef, useEffect } from 'react';
import { ChevronDown, LogOut, Shield, User } from 'lucide-react';

export default function Header({ 
  onHomeClick, 
  onSearchClick, 
  onFAQClick, 
  onEnquiriesClick, 
  enquiriesCount = 0,
  onTrackApplicationClick,
  onApplicationClick,
  onPaymentClick,
  onAccountClick,
  onProfileClick,
  onDashboardClick,
  onAdminClick,
  onLogoutClick,
  isLoggedIn = false,
  currentUser = null,
  userRole,
  currentView = 'home'
}) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const effectiveRole = userRole || currentUser?.role || 'user';

  const isActive = (viewName) => {
    if (viewName === 'home') return currentView === 'home';
    if (viewName === 'browse') return currentView === 'browse';
    if (viewName === 'faq') return currentView === 'faq';
    if (viewName === 'account') return currentView === 'account' || currentView === 'create-account' || currentView === 'my-account' || currentView === 'profile';
    return false;
  };

  const handleNav = (navAction) => {
    setMobileMenuOpen(false);
    setDropdownOpen(false);
    if (navAction) navAction();
  };

  const handleAccountClick = () => {
    if (!isLoggedIn) {
      setDropdownOpen(false);
      if (onAccountClick) onAccountClick();
      else if (onEnquiriesClick) onEnquiriesClick();
    } else if (effectiveRole === 'admin') {
      setDropdownOpen((prev) => !prev);
    } else {
      setDropdownOpen(false);
      if (onAccountClick) onAccountClick();
    }
  };

  return (
    <header className="absolute top-0 left-0 right-0 z-50 w-full select-none bg-transparent pt-[54px] sm:pt-[60px]">
      {/* Full Width Dark Navigation Bar */}
      <div className="w-full bg-[#0b121b] h-[58px] sm:h-[64px] relative shadow-lg">
        <div className="w-full max-w-[1440px] mx-auto h-full grid grid-cols-2 relative px-4 sm:px-8 md:px-12">

          {/* Left Column: Home & Browse cars */}
          <div className="flex items-center justify-evenly pr-14 sm:pr-20 md:pr-24 lg:pr-28">
            <button
              onClick={() => handleNav(onHomeClick)}
              className={`font-sans font-bold text-sm sm:text-base md:text-lg tracking-tight transition-colors cursor-pointer bg-transparent border-none ${
                isActive('home') ? 'text-[#8cc63f]' : 'text-white hover:text-[#8cc63f]'
              }`}
            >
              Home
            </button>
            <button
              onClick={() => handleNav(onSearchClick)}
              className={`font-sans font-bold text-sm sm:text-base md:text-lg tracking-tight transition-colors cursor-pointer bg-transparent border-none whitespace-nowrap ${
                isActive('browse') ? 'text-[#8cc63f]' : 'text-white hover:text-[#8cc63f]'
              }`}
            >
              Browse cars
            </button>
          </div>

          {/* Centered Circular Logo Badge */}
          <div className="absolute left-1/2 -translate-x-1/2 top-1/2 -translate-y-1/2 z-30">
            <button 
              onClick={() => handleNav(onHomeClick)} 
              className="block focus:outline-none group bg-transparent border-none cursor-pointer"
              aria-label="R2 BuyCar Home"
            >
              <div className="w-[100px] h-[100px] sm:w-[125px] sm:h-[125px] md:w-[135px] md:h-[135px] rounded-full bg-white p-0.5 sm:p-1 shadow-lg ring-2 ring-white flex items-center justify-center overflow-hidden transition-transform duration-300 group-hover:scale-105">
                <img
                  src="https://r2-buy-car.vercel.app/logo.jpeg"
                  alt="R2 BuyCar Logo"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover rounded-full aspect-square block"
                />
              </div>
            </button>
          </div>

          {/* Right Column: FAQ & Account */}
          <div className="flex items-center justify-evenly pl-14 sm:pl-20 md:pl-24 lg:pl-28 relative">
            <button
              onClick={() => handleNav(onFAQClick)}
              className={`font-sans font-bold text-sm sm:text-base md:text-lg tracking-tight transition-colors cursor-pointer bg-transparent border-none ${
                isActive('faq') ? 'text-[#8cc63f]' : 'text-white hover:text-[#8cc63f]'
              }`}
            >
              FAQ
            </button>

            {/* Account Button Container */}
            <div className="relative" ref={dropdownRef}>
              <button
                onClick={handleAccountClick}
                className="bg-[#80c342] hover:bg-[#71b232] text-[#0b121b] font-bold text-sm sm:text-base md:text-lg px-5 sm:px-7 py-1 sm:py-1.5 rounded-xl transition-all cursor-pointer border-none shadow-sm flex items-center gap-1.5 whitespace-nowrap"
              >
                <span>Account</span>
                {isLoggedIn && effectiveRole === 'admin' && (
                  <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${dropdownOpen ? 'rotate-180' : ''}`} />
                )}
              </button>

              {/* Dropdown Menu - Rendered only for Admin users */}
              {isLoggedIn && effectiveRole === 'admin' && dropdownOpen && (
                <div className="absolute right-0 mt-2 w-48 bg-[#0b121b] border border-slate-700/80 rounded-xl shadow-2xl py-2 z-50 text-left overflow-hidden">
                  <button
                    onClick={() => {
                      setDropdownOpen(false);
                      if (onAdminClick) onAdminClick();
                    }}
                    className="w-full text-left px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#1a283a] hover:text-[#8cc63f] transition-colors flex items-center gap-2.5 cursor-pointer border-none bg-transparent"
                  >
                    <Shield className="w-4 h-4 text-[#8cc63f]" />
                    <span>Admin Panel</span>
                  </button>

                  <button
                    onClick={() => {
                      setDropdownOpen(false);
                      if (onProfileClick) onProfileClick();
                    }}
                    className="w-full text-left px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#1a283a] hover:text-[#8cc63f] transition-colors flex items-center gap-2.5 cursor-pointer border-none bg-transparent"
                  >
                    <User className="w-4 h-4 text-[#8cc63f]" />
                    <span>Profile</span>
                  </button>

                  <div className="my-1 border-t border-slate-800"></div>

                  <button
                    onClick={() => {
                      setDropdownOpen(false);
                      if (onLogoutClick) onLogoutClick();
                    }}
                    className="w-full text-left px-4 py-2.5 text-sm font-semibold text-red-400 hover:bg-[#1a283a] hover:text-red-300 transition-colors flex items-center gap-2.5 cursor-pointer border-none bg-transparent"
                  >
                    <LogOut className="w-4 h-4 text-red-400" />
                    <span>Logout</span>
                  </button>
                </div>
              )}
            </div>
          </div>

        </div>
      </div>
    </header>
  );
}