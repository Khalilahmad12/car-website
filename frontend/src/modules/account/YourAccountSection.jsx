import React, { useState } from 'react';
import axios from 'axios';
import { Eye, EyeOff } from 'lucide-react';

export default function YourAccountSection({ 
  onBack, 
  onCreateAccountClick, 
  onPaymentClick,
  isLoggedIn: propIsLoggedIn,
  currentUser: propCurrentUser,
  initialTab = 'profile',
  onLoginSuccess,
  onSignOut
}) {
  const [isSignedInState, setIsSignedInState] = useState(() => Boolean(localStorage.getItem('token')));
  const isSignedIn = propIsLoggedIn !== undefined ? propIsLoggedIn : isSignedInState;

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [emailError, setEmailError] = useState('');
  const [passwordError, setPasswordError] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [activeTab, setActiveTab] = useState(0);
  const [accountTab, setAccountTab] = useState(initialTab === 'overview' ? 'overview' : 'profile');

  const getUserData = () => {
    if (propCurrentUser) return propCurrentUser;
    try {
      const stored = localStorage.getItem('user');
      return stored ? JSON.parse(stored) : null;
    } catch (e) {
      return null;
    }
  };

  const user = getUserData();

  const handleSignIn = async (e) => {
    if (e) e.preventDefault();
    if (isLoading) return;

    setError('');
    setEmailError('');
    setPasswordError('');
    setIsLoading(true);

    try {
      let apiBaseUrl = import.meta.env.VITE_API_BASE_URL || '';
      if (typeof window !== 'undefined' && apiBaseUrl.includes('localhost') && !window.location.hostname.includes('localhost')) {
        apiBaseUrl = '';
      }
      const endpoint = `${apiBaseUrl}/api/auth/login`;

      const response = await axios.post(
        endpoint,
        { email, password },
        { timeout: 15000 }
      );

      if (response.data && response.data.token) {
        localStorage.setItem('token', response.data.token);
        if (response.data.user) {
          localStorage.setItem('user', JSON.stringify(response.data.user));
        }
        setIsSignedInState(true);
        if (onLoginSuccess) {
          onLoginSuccess(response.data.user);
        }
      } else {
        setError('Login failed. Please try again.');
      }
    } catch (err) {
      if (err.code === 'ECONNABORTED' || (err.message && err.message.includes('timeout'))) {
        setError('Request timed out. Please check your network connection and try again.');
      } else if (err.response) {
        const { status, data } = err.response;
        if (status === 404) {
          setEmailError(data && data.message ? data.message : 'Email not found');
        } else if (status === 401) {
          setPasswordError(data && data.message ? data.message : 'Invalid password');
        } else if (status === 400) {
          const msg = data && data.message ? data.message : '';
          if (msg.toLowerCase().includes('email')) {
            setEmailError(msg);
          } else if (msg.toLowerCase().includes('password')) {
            setPasswordError(msg);
          } else {
            setError(msg || 'Invalid request. Please check your email and password.');
          }
        } else if (status === 500) {
          setError(data && data.message ? data.message : 'Server error, please try again');
        } else if (data && data.message) {
          setError(data.message);
        } else {
          setError(`Error (${status}): Failed to sign in. Please try again.`);
        }
      } else {
        setError('Unable to connect with server');
      }
    } finally {
      setIsLoading(false);
    }
  };

  const handleSignOut = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setIsSignedInState(false);
    if (onSignOut) {
      onSignOut();
    }
  };

  const handleSocialSignIn = (platform) => {
    setIsSignedInState(true);
  };

  const tabs = [
    {
      id: 0,
      label: "View your current rental agreement",
      paragraphs: [
        "Welcome to your personalized rental agreement overview. This document outlines the key details of your rent-to-buy scheme, including your obligations and options throughout the rental period. Please review this information carefully.",
        "Your rental agreement includes details such as the vehicle you have selected, the rental term, monthly payment amount, and the conditions for exercising your purchase option at the end of the agreement. It also specifies your responsibilities regarding vehicle maintenance, insurance, and timely payments.",
        "By entering into this agreement, you agree to adhere to all terms outlined, including maintaining the vehicle in good condition, making payments on schedule, and complying with legal and safety requirements.",
        "You will receive periodic updates about your rental status, upcoming payments, and any actions needed to exercise your purchase option. If you have any questions or need to make changes to your agreement, our customer support team is here to assist.",
        "Thank you for choosing our rent-to-buy scheme. We look forward to helping you drive and own your new vehicle."
      ]
    },
    {
      id: 1,
      label: "Track your payment history.",
      paragraphs: [
        "Track your payment history easily and transparently. View all past rental installment payments, scheduled upcoming Direct Debits, and processed transaction receipts.",
        "Keeping track of your rent-to-buy payments ensures you stay on path toward full vehicle ownership at the end of your rental term.",
        "If you need official PDF payment receipts or annual statements, you can view and download your payment history records at any time."
      ]
    },
    {
      id: 2,
      label: "Update your personal information.",
      paragraphs: [
        "Keep your personal information and contact preferences up to date to ensure seamless communication and accurate vehicle documentation.",
        "You can update your residential address, primary phone numbers, email address, and emergency contact details here.",
        "Accurate personal details ensure that all legal agreements, DVLA registrations, and insurance documents remain valid."
      ]
    },
    {
      id: 3,
      label: "Download or view copies of your rental agreements, invoices, and other important documents.",
      paragraphs: [
        "Access your digital document library anytime. Download signed copies of your master rental agreement, monthly VAT invoices, and vehicle insurance certificates.",
        "All uploaded compliance documents, driving license checks, and proof of address records are securely archived in your account for easy reference.",
        "If you require paper copies or official document duplicates for legal or registration purposes, please contact our customer support team."
      ]
    },
    {
      id: 4,
      label: "Making Payments.",
      paragraphs: [
        "We offer flexible and secure payment methods for your rent-to-buy agreement.",
        "Your default payment method is automated Direct Debit, ensuring your payments are always submitted on time without hassle.",
        "You can also make instant online payments using credit or debit cards, update your bank card details, or schedule advance payments through our secure gateway."
      ]
    },
    {
      id: 5,
      label: "Manage Your Vehicle.",
      paragraphs: [
        "Overview and active management for your rented vehicle. Monitor annual mileage limits, scheduled maintenance, and MOT inspection dates.",
        "All vehicles in our rent-to-buy program include comprehensive warranty support, breakdown cover, and routine service scheduling.",
        "If your vehicle requires servicing or repairs, you can book an appointment at an authorized service partner near you."
      ]
    },
    {
      id: 6,
      label: "End of Rental & Purchase Options.",
      paragraphs: [
        "Explore your options when approaching the conclusion of your rental term.",
        "Under our Rent-to-Buy scheme, upon completing all monthly payments, you hold the guaranteed right to purchase and transfer 100% full ownership of the vehicle for just £1.00.",
        "Alternatively, you may choose to upgrade to a brand-new vehicle model or return the vehicle in accordance with our return terms."
      ]
    },
    {
      id: 7,
      label: "Support & Assistance.",
      paragraphs: [
        "Our dedicated customer care team is available to assist you with any inquiries or issues regarding your vehicle or account.",
        "Submit a support ticket, request a callback from an account manager, or consult our comprehensive FAQ knowledge base.",
        "We are committed to delivering exceptional support throughout your entire rent-to-buy journey."
      ]
    },
    {
      id: 8,
      label: "Secure & Confidential.",
      paragraphs: [
        "Your privacy and security are our top priorities. All personal data, financial transactions, and documents are encrypted using enterprise 256-bit SSL protection.",
        "We strictly adhere to UK GDPR guidelines and privacy regulations to ensure your confidential details remain safe.",
        "Your personal details are stored securely and are never shared with unauthorized third parties."
      ]
    }
  ];

  if (isSignedIn) {
    const fullName = user ? `${user.firstName || ''} ${user.lastName || ''}`.trim() : '';
    const userEmail = user?.email || 'N/A';
    const userRole = user?.role ? user.role.charAt(0).toUpperCase() + user.role.slice(1) : 'Customer';

    return (
      <div id="account-page" className="bg-[#eaeef4] min-h-screen pb-16">
        
        {/* Top Green Banner */}
        <div 
          className="pt-28 sm:pt-36 pb-12 sm:pb-16 shadow-sm w-full relative overflow-hidden bg-cover bg-center bg-no-repeat bg-[#83c639]"
          style={{ backgroundImage: "url('https://rent2-buy-images.vercel.app/section-bg%20(1).png')" }}
        >
          <div className="max-w-4xl mx-auto px-6 md:px-8 text-left relative z-10">
            <h1 className="text-4xl md:text-[54px] font-extrabold text-[#11223f] tracking-tight font-sans leading-none">
              {accountTab === 'overview' ? 'Agreement & Overview' : 'User Profile'}
            </h1>
          </div>
        </div>

        {/* Account Content Container */}
        <div className="w-full">
          <div className="bg-white rounded-b-3xl rounded-t-none shadow-[0_25px_60px_-15px_rgba(0,0,0,0.15)] border-b border-slate-200/80 px-6 py-10 md:px-12 md:py-16">
            <div className="max-w-4xl mx-auto">
              
              {/* Sub-navigation Tabs & Sign Out */}
              <div className="flex flex-wrap items-center justify-between pb-6 mb-8 border-b border-slate-200 gap-4">
                <div className="flex items-center space-x-6">
                  <button
                    type="button"
                    onClick={() => setAccountTab('profile')}
                    className={`text-base sm:text-lg font-bold transition-colors cursor-pointer bg-transparent border-none ${
                      accountTab === 'profile'
                        ? 'text-[#6bbd1c] border-b-2 border-[#6bbd1c] pb-1'
                        : 'text-[#2f4d7e] hover:text-slate-500'
                    }`}
                  >
                    Profile
                  </button>
                  <button
                    type="button"
                    onClick={() => setAccountTab('overview')}
                    className={`text-base sm:text-lg font-bold transition-colors cursor-pointer bg-transparent border-none ${
                      accountTab === 'overview'
                        ? 'text-[#6bbd1c] border-b-2 border-[#6bbd1c] pb-1'
                        : 'text-[#2f4d7e] hover:text-slate-500'
                    }`}
                  >
                    Agreement & Overview
                  </button>
                </div>

                <button
                  type="button"
                  onClick={handleSignOut}
                  className="text-xs text-red-600 font-bold hover:underline cursor-pointer bg-transparent border-none"
                >
                  Sign out
                </button>
              </div>

              {/* PROFILE TAB */}
              {accountTab === 'profile' && (
                <div className="space-y-6 text-left">
                  <h2 className="text-[20px] md:text-[24px] font-extrabold text-[#2f4d7e] tracking-tight">
                    Profile Information
                  </h2>

                  <div className="bg-slate-50 rounded-xl p-6 sm:p-8 border border-slate-200">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-8">
                      <div>
                        <span className="text-xs font-bold uppercase tracking-wider text-slate-400 block mb-1">
                          First Name
                        </span>
                        <p className="text-base font-bold text-[#2f4d7e]">
                          {user?.firstName || 'Not provided'}
                        </p>
                      </div>

                      <div>
                        <span className="text-xs font-bold uppercase tracking-wider text-slate-400 block mb-1">
                          Last Name
                        </span>
                        <p className="text-base font-bold text-[#2f4d7e]">
                          {user?.lastName || 'Not provided'}
                        </p>
                      </div>

                      <div>
                        <span className="text-xs font-bold uppercase tracking-wider text-slate-400 block mb-1">
                          Email Address
                        </span>
                        <p className="text-base font-semibold text-[#2f4d7e] break-all">
                          {userEmail}
                        </p>
                      </div>

                      <div>
                        <span className="text-xs font-bold uppercase tracking-wider text-slate-400 block mb-1">
                          Phone Number
                        </span>
                        <p className="text-base font-semibold text-[#2f4d7e]">
                          {user?.phone1 || user?.phone2 || 'Not provided'}
                        </p>
                      </div>

                      <div>
                        <span className="text-xs font-bold uppercase tracking-wider text-slate-400 block mb-1">
                          Date of Birth
                        </span>
                        <p className="text-base font-semibold text-[#2f4d7e]">
                          {user?.dob || 'Not provided'}
                        </p>
                      </div>

                      <div>
                        <span className="text-xs font-bold uppercase tracking-wider text-slate-400 block mb-1">
                          Account Role
                        </span>
                        <p className="text-base font-semibold text-[#2f4d7e]">
                          {userRole}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* OVERVIEW TAB */}
              {accountTab === 'overview' && (
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-start">
                  <div className="space-y-6 text-left">
                    <h2 className="text-[20px] md:text-[24px] font-extrabold text-[#2f4d7e] tracking-tight leading-tight">
                      Overview of your account
                    </h2>
                    
                    <div className="flex flex-col space-y-4 text-left" id="account-tabs-list">
                      {tabs.map((tab) => {
                        const isSelected = activeTab === tab.id;
                        return (
                          <button
                            key={tab.id}
                            onClick={() => setActiveTab(tab.id)}
                            className={`text-left text-[14px] sm:text-[15px] leading-relaxed transition-all duration-200 cursor-pointer p-1 rounded-md font-medium border-none bg-transparent focus:outline-none ${
                              isSelected
                                ? 'text-[#6bbd1c] hover:text-[#5a9e18]'
                                : 'text-[#2f4d7e] hover:text-slate-500'
                            }`}
                          >
                            {tab.label}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="bg-slate-50 rounded-xl p-4 md:p-6 space-y-4 text-[#2f4d7e] text-[14px] sm:text-[15px] leading-relaxed font-normal border border-slate-200 text-left">
                    {tabs[activeTab]?.paragraphs.map((p, idx) => (
                      <p key={idx} className="text-[#2f4d7e]">
                        {p}
                      </p>
                    ))}
                    {onPaymentClick && (
                      <div className="pt-4">
                        <button
                          onClick={onPaymentClick}
                          className="bg-[#5ec612] hover:bg-[#50ad0e] text-white font-extrabold text-[14px] px-6 py-2.5 rounded-full shadow-sm transition-all cursor-pointer inline-flex items-center gap-2"
                        >
                          Make a payment now
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              )}

            </div>
          </div>
        </div>

        <div className="mt-12 text-center" id="account-back-btn-container">
          <button
            onClick={onBack}
            className="inline-flex items-center justify-center border border-slate-400 text-[#2f4d7e] font-bold text-[14px] px-8 py-2 rounded-full hover:bg-[#2f4d7e] hover:text-white transition-all duration-200 cursor-pointer shadow-sm"
          >
            Back
          </button>
        </div>

      </div>
    );
  }

  return (
    <div id="account-sign-in-page" className="bg-white min-h-screen flex flex-col font-sans select-none text-[#1f3f79]">
      
      {/* Top Green Hero Banner */}
      <div 
        className="w-full pt-28 sm:pt-32 md:pt-36 pb-10 sm:pb-14 bg-[#82c638] bg-cover bg-center bg-no-repeat shadow-xs"
        style={{ backgroundImage: "url('https://rent2-buy-images.vercel.app/section-bg%20(1).png')" }}
      >
        <div className="max-w-7xl mx-auto px-6 sm:px-10 text-left">
          <h1 className="text-3xl sm:text-4xl md:text-[52px] font-black text-black tracking-tight leading-tight">
            Sign in
          </h1>
        </div>
      </div>

      {/* Main Sign In Form Container */}
      <div className="flex-1 bg-white py-10 md:py-14 px-4 sm:px-6 flex items-center justify-center">
        <div className="w-full max-w-[420px] mx-auto text-center space-y-4">
          
          <h2 className="text-2xl sm:text-[28px] font-bold text-[#1f3f79] tracking-tight">
            Welcome back
          </h2>
          
          <p className="text-xs sm:text-sm font-medium text-[#1f3f79]/90 leading-normal max-w-xs mx-auto">
            By continuing, you agree to our Terms of Service and Privacy Policy
          </p>

          {/* Social Sign-in Buttons */}
          <div className="space-y-6 pt-2">
            <button
              type="button"
              onClick={() => handleSocialSignIn('Google')}
              className="w-full bg-[#1f3f79] hover:bg-[#152e59] text-white font-bold text-base sm:text-lg py-3.5 px-6 rounded-full flex items-center justify-center gap-3 transition-all cursor-pointer shadow-xs"
            >
              <svg className="w-6 h-6 shrink-0" viewBox="0 0 24 24">
                <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" />
                <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
                <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z" fill="#FBBC05" />
                <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z" fill="#EA4335" />
              </svg>
              <span>Sign in with google</span>
            </button>

            <button
              type="button"
              onClick={() => handleSocialSignIn('Facebook')}
              className="w-full bg-[#1d56e2] hover:bg-[#1544bb] text-white font-bold text-base sm:text-lg py-3.5 px-6 rounded-full flex items-center justify-center transition-all cursor-pointer shadow-xs"
            >
              <span>Sign in with Facebook</span>
            </button>

            <button
              type="button"
              onClick={() => handleSocialSignIn('Gmail')}
              className="w-full bg-[#1ccfe6] hover:bg-[#13b3c8] text-white font-bold text-base sm:text-lg py-3.5 px-6 rounded-full flex items-center justify-center transition-all cursor-pointer shadow-xs"
            >
              <span>Sign in Gmail</span>
            </button>
          </div>

          {/* Divider */}
          <div className="flex items-center justify-center my-5 max-w-sm mx-auto">
            <div className="h-[1px] bg-[#1f3f79]/35 flex-1"></div>
            <span className="px-3 text-xs sm:text-sm font-medium text-[#1f3f79] whitespace-nowrap">
              or sign in the email
            </span>
            <div className="h-[1px] bg-[#1f3f79]/35 flex-1"></div>
          </div>

          {/* Email / Password Form */}
          <form onSubmit={handleSignIn} className="space-y-4 text-left max-w-sm mx-auto">
            {error && (
              <div className="bg-rose-50 border border-rose-200 text-rose-700 font-medium text-xs sm:text-sm p-3 rounded-xl text-center">
                {error}
              </div>
            )}

            <div>
              <label className="text-xs sm:text-sm font-semibold text-[#1f3f79] mb-1.5 block">
                Enter your email
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (emailError) setEmailError('');
                }}
                className={`w-full border ${emailError ? 'border-rose-500' : 'border-[#1f3f79]/35'} rounded-xl h-11 px-3.5 text-[#1f3f79] text-sm sm:text-base bg-white focus:outline-none focus:border-[#1f3f79] focus:ring-1 focus:ring-[#1f3f79] transition-all`}
              />
              {emailError && (
                <p className="text-rose-500 text-xs font-medium mt-1">❌ {emailError}</p>
              )}
            </div>

            <div>
              <label className="text-xs sm:text-sm font-semibold text-[#1f3f79] mb-1.5 block">
                Enter your password
              </label>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  required
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    if (passwordError) setPasswordError('');
                  }}
                  className={`w-full border ${passwordError ? 'border-rose-500' : 'border-[#1f3f79]/35'} rounded-xl h-11 pl-3.5 pr-10 text-[#1f3f79] text-sm sm:text-base bg-white focus:outline-none focus:border-[#1f3f79] focus:ring-1 focus:ring-[#1f3f79] transition-all`}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[#1f3f79]/60 hover:text-[#1f3f79] transition-colors cursor-pointer"
                >
                  {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
              {passwordError && (
                <p className="text-rose-500 text-xs font-medium mt-1">❌ {passwordError}</p>
              )}
            </div>

            <p className="text-xs sm:text-sm font-medium text-[#1f3f79]/90 leading-normal text-center max-w-xs mx-auto pt-1.5 pb-1.5">
              By continuing, you agree to our Terms of Service and Privacy Policy
            </p>

            {/* Bottom Action Buttons */}
            <div className="flex items-center justify-center gap-3 pt-1">
              <button
                type="submit"
                disabled={isLoading}
                className="bg-[#60ce08] hover:bg-[#52b405] text-white font-bold text-base sm:text-lg px-8 sm:px-9 py-2.5 rounded-full shadow-xs transition-all cursor-pointer text-center disabled:opacity-70 disabled:cursor-not-allowed hover:scale-[1.01] active:scale-[0.99]"
              >
                {isLoading ? 'Signing in...' : 'Sign in'}
              </button>

              {onCreateAccountClick && (
                <button
                  type="button"
                  onClick={onCreateAccountClick}
                  className="bg-white hover:bg-slate-50 text-[#1f3f79] border border-[#1f3f79] font-bold text-base sm:text-lg px-6 py-2.5 rounded-full transition-all cursor-pointer whitespace-nowrap shadow-2xs"
                >
                  Create an account
                </button>
              )}
            </div>
          </form>

        </div>
      </div>

      {/* Bottom Light Purple Shadow/Gradient Section with Back Button */}
      <div className="w-full bg-gradient-to-b from-[#ece7fb] via-[#ffffff] to-[#ffffff] pt-12 pb-16 text-center shadow-[inset_0_12px_24px_-8px_rgba(180,165,240,0.35)] flex justify-center items-center mt-auto">
        <button
          type="button"
          onClick={onBack}
          className="border border-[#1f3f79] text-[#1f3f79] font-semibold text-sm px-8 py-1.5 rounded-full hover:bg-[#1f3f79] hover:text-white transition-all cursor-pointer bg-white/70 shadow-xs"
        >
          Back
        </button>
      </div>

    </div>
  );
}