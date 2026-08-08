import React, { useState, useRef } from 'react';
import { Calendar, Eye, EyeOff } from 'lucide-react';
import axios from 'axios';

export default function CreateAccountSection({ onBack, onSuccess }) {
  const [firstName, setFirstName] = useState('Simon');
  const [lastName, setLastName] = useState('Burns');
  const [email, setEmail] = useState('simonburns@example.com');
  const [dob, setDob] = useState('');
  const [phone1, setPhone1] = useState('');
  const [phone2, setPhone2] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [isSuccess, setIsSuccess] = useState(false);
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const [fieldErrors, setFieldErrors] = useState({
    firstName: '',
    lastName: '',
    email: '',
    dob: '',
    phone1: '',
    phone2: '',
    password: '',
    confirmPassword: '',
  });

  const firstNameRef = useRef(null);
  const lastNameRef = useRef(null);
  const emailRef = useRef(null);
  const dobRef = useRef(null);
  const phone1Ref = useRef(null);
  const phone2Ref = useRef(null);
  const passwordRef = useRef(null);
  const confirmPasswordRef = useRef(null);

  const validateField = (fieldName, val, currentValues = {}) => {
    let err = '';
    const trimmed = typeof val === 'string' ? val.trim() : '';

    if (fieldName === 'firstName') {
      if (!trimmed) {
        err = 'First name is required.';
      } else if (trimmed.length < 2) {
        err = 'First name must be at least 2 characters.';
      } else if (!/^[A-Za-z\s'-]+$/.test(trimmed)) {
        err = 'First name cannot contain numbers.';
      }
    } else if (fieldName === 'lastName') {
      if (!trimmed) {
        err = 'Last name is required.';
      } else if (trimmed.length < 2) {
        err = 'Last name must be at least 2 characters.';
      } else if (!/^[A-Za-z\s'-]+$/.test(trimmed)) {
        err = 'Last name cannot contain numbers.';
      }
    } else if (fieldName === 'email') {
      if (!trimmed) {
        err = 'Email address is required.';
      } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
        err = 'Please enter a valid email address.';
      }
    } else if (fieldName === 'phone1') {
      if (trimmed && !/^\+?[\d\s-]{7,15}$/.test(trimmed)) {
        err = 'Phone number 1 must be numeric.';
      }
    } else if (fieldName === 'phone2') {
      if (trimmed && !/^\+?[\d\s-]{7,15}$/.test(trimmed)) {
        err = 'Phone number 2 must be numeric.';
      }
    } else if (fieldName === 'password') {
      if (!val) {
        err = 'Password is required.';
      } else if (val.length < 8) {
        err = 'Password must be at least 8 characters.';
      } else if (!/[a-z]/.test(val)) {
        err = 'Password must contain at least one lowercase letter.';
      } else if (!/[A-Z]/.test(val)) {
        err = 'Password must contain at least one uppercase letter.';
      } else if (!/[0-9]/.test(val)) {
        err = 'Password must contain at least one number.';
      }
    } else if (fieldName === 'confirmPassword') {
      const passToCompare = currentValues.password !== undefined ? currentValues.password : password;
      if (!val) {
        err = 'Please confirm your password.';
      } else if (val !== passToCompare) {
        err = 'Passwords do not match.';
      }
    }

    return err;
  };

  const handleFieldChange = (setter, fieldName, value) => {
    setter(value);
    setError('');
    const newErr = validateField(fieldName, value, {
      firstName,
      lastName,
      email,
      dob,
      phone1,
      phone2,
      password,
      confirmPassword,
    });
    setFieldErrors((prev) => ({ ...prev, [fieldName]: newErr }));

    if (fieldName === 'password' && confirmPassword) {
      const confirmErr = validateField('confirmPassword', confirmPassword, { password: value });
      setFieldErrors((prev) => ({ ...prev, confirmPassword: confirmErr }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    const values = { firstName, lastName, email, dob, phone1, phone2, password, confirmPassword };
    const errorsObj = {
      firstName: validateField('firstName', firstName, values),
      lastName: validateField('lastName', lastName, values),
      email: validateField('email', email, values),
      dob: validateField('dob', dob, values),
      phone1: validateField('phone1', phone1, values),
      phone2: validateField('phone2', phone2, values),
      password: validateField('password', password, values),
      confirmPassword: validateField('confirmPassword', confirmPassword, values),
    };

    setFieldErrors(errorsObj);

    const firstErrField = Object.keys(errorsObj).find((key) => errorsObj[key]);
    if (firstErrField) {
      const refMap = {
        firstName: firstNameRef,
        lastName: lastNameRef,
        email: emailRef,
        dob: dobRef,
        phone1: phone1Ref,
        phone2: phone2Ref,
        password: passwordRef,
        confirmPassword: confirmPasswordRef,
      };
      if (refMap[firstErrField] && refMap[firstErrField].current) {
        refMap[firstErrField].current.focus();
      }
      return;
    }

    setIsLoading(true);

    try {
      let apiBaseUrl = import.meta.env.VITE_API_BASE_URL || '';
      if (typeof window !== 'undefined' && apiBaseUrl.includes('localhost') && !window.location.hostname.includes('localhost')) {
        apiBaseUrl = '';
      }
      const endpoint = `${apiBaseUrl}/api/auth/signup`;

      const payload = {
        firstName: firstName.trim(),
        lastName: lastName.trim(),
        email: email.trim().toLowerCase(),
        dob,
        phone1: phone1.trim(),
        phone2: phone2.trim(),
        password,
      };

      const response = await axios.post(endpoint, payload, { timeout: 15000 });

      if (response.data && response.data.token) {
        localStorage.setItem('token', response.data.token);
        localStorage.setItem('user', JSON.stringify(response.data.user));
      }

      setIsSuccess(true);
      if (onSuccess) {
        setTimeout(() => {
          onSuccess(response.data);
        }, 2000);
      }
    } catch (err) {
      if (err.code === 'ECONNABORTED' || (err.message && err.message.includes('timeout'))) {
        setError('Request timed out. Please check your network connection and try again.');
      } else if (err.response) {
        const { status, data } = err.response;
        if (status === 409) {
          const msg = data && data.message ? data.message : 'An account with this email address already exists.';
          setFieldErrors((prev) => ({ ...prev, email: msg }));
          setError(msg);
        } else if (status === 400) {
          if (data && data.errors && Array.isArray(data.errors)) {
            const backendFieldErrors = {};
            data.errors.forEach((e) => {
              const field = e.path || e.param;
              if (field && fieldErrors.hasOwnProperty(field)) {
                backendFieldErrors[field] = e.msg || e.message;
              }
            });
            if (Object.keys(backendFieldErrors).length > 0) {
              setFieldErrors((prev) => ({ ...prev, ...backendFieldErrors }));
            } else {
              setError(data.message || 'Validation error. Please check your input.');
            }
          } else {
            setError(data && data.message ? data.message : 'Invalid request parameters. Please verify your input.');
          }
        } else if (status === 500) {
          setError(data && data.message ? data.message : 'Server Error (500): Something went wrong on the server. Please try again later.');
        } else if (data && data.message) {
          setError(data.message);
        } else {
          setError(`Error (${status}): Failed to create account. Please try again.`);
        }
      } else {
        setError('Network Error: Unable to reach the backend server. Please verify your connection.');
      }
    } finally {
      setIsLoading(false);
    }
  };

  const handleSocialClick = (platform) => {
    // Social sign in handler
  };

  return (
    <div id="create-account-page" className="bg-white min-h-screen flex flex-col font-sans select-none text-[#1e293b]">
      
      {/* Top Green Hero Banner */}
      <div 
        className="w-full pt-28 sm:pt-32 md:pt-36 pb-10 sm:pb-14 bg-[#82c638] bg-cover bg-center bg-no-repeat shadow-xs"
        style={{ backgroundImage: "url('https://rent2-buy-images.vercel.app/section-bg%20(1).png')" }}
      >
        <div className="max-w-7xl mx-auto px-6 sm:px-10 text-left">
          <h1 className="text-3xl sm:text-4xl md:text-[52px] font-black text-black tracking-tight leading-tight">
            Create account
          </h1>
        </div>
      </div>

      {/* Main Form Content */}
      <main className="flex-1 max-w-5xl w-full mx-auto px-6 sm:px-10 py-10 md:py-14 bg-white">
        {isSuccess ? (
          <div className="text-center py-12 space-y-4">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-[#82c638]/20 text-[#82c638] mb-2">
              <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <h2 className="text-2xl font-bold text-[#1f3f79]">Account Created Successfully!</h2>
            <p className="text-[#1f3f79]/80 max-w-md mx-auto">
              Thank you for creating an account with R2 BuyCar. Redirecting...
            </p>
            <button
              type="button"
              onClick={onBack}
              className="bg-[#60ce08] hover:bg-[#52b405] text-white font-bold text-sm px-8 py-2.5 rounded-full shadow-2xs transition-all cursor-pointer"
            >
              Continue
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-8" noValidate>
            
            <h2 className="text-2xl sm:text-3xl font-bold text-[#1f3f79] tracking-tight text-left">
              Please add your details
            </h2>

            {error && (
              <div className="bg-rose-50 border border-rose-200 text-rose-700 font-medium text-sm p-3.5 rounded-xl text-center">
                {error}
              </div>
            )}

            {/* 2 Column Form Fields Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-6 text-left">
              
              {/* First Name */}
              <div>
                <label htmlFor="firstName" className="text-sm sm:text-base font-semibold text-[#1f3f79] mb-2 block">
                  First name
                </label>
                <input
                  id="firstName"
                  ref={firstNameRef}
                  type="text"
                  placeholder="Simon"
                  value={firstName}
                  onChange={(e) => handleFieldChange(setFirstName, 'firstName', e.target.value)}
                  className={`w-full border ${fieldErrors.firstName ? 'border-rose-500' : 'border-[#1f3f79]/35'} rounded-xl h-12 px-4 text-[#1f3f79] text-base bg-white focus:outline-none focus:border-[#1f3f79] focus:ring-1 focus:ring-[#1f3f79] transition-all`}
                />
                {fieldErrors.firstName && (
                  <p className="text-rose-500 text-xs sm:text-sm font-medium mt-1">❌ {fieldErrors.firstName}</p>
                )}
              </div>

              {/* Last Name */}
              <div>
                <label htmlFor="lastName" className="text-sm sm:text-base font-semibold text-[#1f3f79] mb-2 block">
                  Last name
                </label>
                <input
                  id="lastName"
                  ref={lastNameRef}
                  type="text"
                  placeholder="Burns"
                  value={lastName}
                  onChange={(e) => handleFieldChange(setLastName, 'lastName', e.target.value)}
                  className={`w-full border ${fieldErrors.lastName ? 'border-rose-500' : 'border-[#1f3f79]/35'} rounded-xl h-12 px-4 text-[#1f3f79] text-base bg-white focus:outline-none focus:border-[#1f3f79] focus:ring-1 focus:ring-[#1f3f79] transition-all`}
                />
                {fieldErrors.lastName && (
                  <p className="text-rose-500 text-xs sm:text-sm font-medium mt-1">❌ {fieldErrors.lastName}</p>
                )}
              </div>

              {/* Email Address */}
              <div>
                <label htmlFor="email" className="text-sm sm:text-base font-semibold text-[#1f3f79] mb-2 block">
                  Email address
                </label>
                <input
                  id="email"
                  ref={emailRef}
                  type="email"
                  placeholder="Simonburns@example.com"
                  value={email}
                  onChange={(e) => handleFieldChange(setEmail, 'email', e.target.value)}
                  className={`w-full border ${fieldErrors.email ? 'border-rose-500' : 'border-[#1f3f79]/35'} rounded-xl h-12 px-4 text-[#1f3f79] text-base bg-white focus:outline-none focus:border-[#1f3f79] focus:ring-1 focus:ring-[#1f3f79] transition-all`}
                />
                {fieldErrors.email && (
                  <p className="text-rose-500 text-xs sm:text-sm font-medium mt-1">❌ {fieldErrors.email}</p>
                )}
              </div>

              {/* Date of Birth */}
              <div>
                <label htmlFor="dob" className="text-sm sm:text-base font-semibold text-[#1f3f79] mb-2 block">
                  Date of birth (dd/mm/yy)
                </label>
                <div className="relative">
                  <input
                    id="dob"
                    ref={dobRef}
                    type="date"
                    max={new Date().toISOString().split('T')[0]}
                    value={dob}
                    onChange={(e) => handleFieldChange(setDob, 'dob', e.target.value)}
                    className={`w-full border ${fieldErrors.dob ? 'border-rose-500' : 'border-[#1f3f79]/35'} rounded-xl h-12 pl-4 pr-10 text-[#1f3f79] text-base bg-white focus:outline-none focus:border-[#1f3f79] focus:ring-1 focus:ring-[#1f3f79] transition-all cursor-pointer`}
                  />
                  <Calendar className="w-5 h-5 absolute right-3.5 top-1/2 -translate-y-1/2 text-[#1f3f79]/60 pointer-events-none" />
                </div>
                {fieldErrors.dob && (
                  <p className="text-rose-500 text-xs sm:text-sm font-medium mt-1">❌ {fieldErrors.dob}</p>
                )}
              </div>

              {/* Phone number 1 */}
              <div>
                <label htmlFor="phone1" className="text-sm sm:text-base font-semibold text-[#1f3f79] mb-2 block">
                  Phone number
                </label>
                <input
                  id="phone1"
                  ref={phone1Ref}
                  type="tel"
                  value={phone1}
                  onChange={(e) => handleFieldChange(setPhone1, 'phone1', e.target.value)}
                  className={`w-full border ${fieldErrors.phone1 ? 'border-rose-500' : 'border-[#1f3f79]/35'} rounded-xl h-12 px-4 text-[#1f3f79] text-base bg-white focus:outline-none focus:border-[#1f3f79] focus:ring-1 focus:ring-[#1f3f79] transition-all`}
                />
                {fieldErrors.phone1 && (
                  <p className="text-rose-500 text-xs sm:text-sm font-medium mt-1">❌ {fieldErrors.phone1}</p>
                )}
              </div>

              {/* Phone number 2 */}
              <div>
                <label htmlFor="phone2" className="text-sm sm:text-base font-semibold text-[#1f3f79] mb-2 block">
                  Phone number
                </label>
                <input
                  id="phone2"
                  ref={phone2Ref}
                  type="tel"
                  value={phone2}
                  onChange={(e) => handleFieldChange(setPhone2, 'phone2', e.target.value)}
                  className={`w-full border ${fieldErrors.phone2 ? 'border-rose-500' : 'border-[#1f3f79]/35'} rounded-xl h-12 px-4 text-[#1f3f79] text-base bg-white focus:outline-none focus:border-[#1f3f79] focus:ring-1 focus:ring-[#1f3f79] transition-all`}
                />
                {fieldErrors.phone2 && (
                  <p className="text-rose-500 text-xs sm:text-sm font-medium mt-1">❌ {fieldErrors.phone2}</p>
                )}
              </div>

              {/* Password */}
              <div>
                <label htmlFor="password" className="text-sm sm:text-base font-semibold text-[#1f3f79] mb-2 block">
                  Password
                </label>
                <div className="relative">
                  <input
                    id="password"
                    ref={passwordRef}
                    type={showPassword ? 'text' : 'password'}
                    value={password}
                    onChange={(e) => handleFieldChange(setPassword, 'password', e.target.value)}
                    className={`w-full border ${fieldErrors.password ? 'border-rose-500' : 'border-[#1f3f79]/35'} rounded-xl h-12 pl-4 pr-10 text-[#1f3f79] text-base bg-white focus:outline-none focus:border-[#1f3f79] focus:ring-1 focus:ring-[#1f3f79] transition-all`}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                    className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[#1f3f79]/60 hover:text-[#1f3f79] transition-colors cursor-pointer"
                  >
                    {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                  </button>
                </div>
                {fieldErrors.password && (
                  <p className="text-rose-500 text-xs sm:text-sm font-medium mt-1">❌ {fieldErrors.password}</p>
                )}
              </div>

              {/* Confirm Password */}
              <div>
                <label htmlFor="confirmPassword" className="text-sm sm:text-base font-semibold text-[#1f3f79] mb-2 block">
                  Confirm password
                </label>
                <div className="relative">
                  <input
                    id="confirmPassword"
                    ref={confirmPasswordRef}
                    type={showConfirmPassword ? 'text' : 'password'}
                    value={confirmPassword}
                    onChange={(e) => handleFieldChange(setConfirmPassword, 'confirmPassword', e.target.value)}
                    className={`w-full border ${fieldErrors.confirmPassword ? 'border-rose-500' : 'border-[#1f3f79]/35'} rounded-xl h-12 pl-4 pr-10 text-[#1f3f79] text-base bg-white focus:outline-none focus:border-[#1f3f79] focus:ring-1 focus:ring-[#1f3f79] transition-all`}
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    aria-label={showConfirmPassword ? 'Hide password' : 'Show password'}
                    className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[#1f3f79]/60 hover:text-[#1f3f79] transition-colors cursor-pointer"
                  >
                    {showConfirmPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                  </button>
                </div>
                {fieldErrors.confirmPassword && (
                  <p className="text-rose-500 text-xs sm:text-sm font-medium mt-1">❌ {fieldErrors.confirmPassword}</p>
                )}
              </div>

            </div>

            {/* Social Sign in Buttons Row */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5 pt-4 max-w-4xl mx-auto">
              <button
                type="button"
                onClick={() => handleSocialClick('Google')}
                className="w-full bg-[#1f3f79] hover:bg-[#152e59] text-white font-semibold text-sm sm:text-base py-3 px-4 rounded-full flex items-center justify-center gap-2.5 transition-all cursor-pointer shadow-2xs"
              >
                <svg className="w-4.5 h-4.5 shrink-0" viewBox="0 0 24 24">
                  <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" />
                  <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
                  <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z" fill="#FBBC05" />
                  <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z" fill="#EA4335" />
                </svg>
                <span>Sign in with google</span>
              </button>

              <button
                type="button"
                onClick={() => handleSocialClick('Facebook')}
                className="w-full bg-[#1d56e2] hover:bg-[#1544bb] text-white font-semibold text-sm sm:text-base py-3 px-4 rounded-full flex items-center justify-center transition-all cursor-pointer shadow-2xs"
              >
                <span>Sign in with Facebook</span>
              </button>

              <button
                type="button"
                onClick={() => handleSocialClick('Gmail')}
                className="w-full bg-[#1ccfe6] hover:bg-[#13b3c8] text-white font-semibold text-sm sm:text-base py-3 px-4 rounded-full flex items-center justify-center transition-all cursor-pointer shadow-2xs"
              >
                <span>Sign in Gmail</span>
              </button>
            </div>

            {/* Terms Notice */}
            <p className="text-sm sm:text-base font-medium text-[#1f3f79]/90 text-center pt-2">
              By continuing, you agree to our Terms of Service and Privacy Policy
            </p>

            {/* Create Account Submit Button */}
            <div className="flex justify-center pt-2">
              <button
                type="submit"
                disabled={isLoading}
                className="bg-[#60ce08] hover:bg-[#52b405] text-white font-bold text-lg sm:text-xl px-16 sm:px-20 py-3.5 rounded-full shadow-md transition-all cursor-pointer text-center min-w-[280px] disabled:opacity-70 disabled:cursor-not-allowed hover:scale-[1.01] active:scale-[0.99]"
              >
                {isLoading ? 'Creating account...' : 'Create account'}
              </button>
            </div>

          </form>
        )}
      </main>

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