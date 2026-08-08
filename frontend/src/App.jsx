import React, { useState, useEffect, useCallback } from 'react';
import HomePage from './pages/HomePage';
import BrowseCarsPage from './pages/BrowseCarsPage';
import CarDetailPage from './pages/CarDetailPage';
import FaqPage from './pages/FaqPage';
import MakePaymentPage from './pages/MakePaymentPage';
import AccountPage from './pages/AccountPage';
import MyAccountPage from './pages/MyAccountPage';
import CreateAccountPage from './pages/CreateAccountPage';
import StartApplicationPage from './pages/StartApplicationPage';
import TrackApplicationPage from './pages/TrackApplicationPage';
import CookiePolicyPage from './pages/CookiePolicyPage';
import PrivacyPolicyPage from './pages/PrivacyPolicyPage';
import TermsAndConditionsPage from './pages/TermsAndConditionsPage';
import ContactPage from './pages/ContactPage';
import MessageUsPage from './pages/MessageUsPage';
import AdminLayout from './admin/AdminLayout';
import { CARS_DATA } from './data';

const getCachedOrMockCars = () => {
  try {
    const cached = localStorage.getItem('cached_cars_data');
    if (cached) {
      const parsed = JSON.parse(cached);
      if (Array.isArray(parsed) && parsed.length > 0) {
        return parsed;
      }
    }
  } catch (e) {
    console.error('Failed to read cached cars from localStorage:', e);
  }
  return CARS_DATA || [];
};

export default function App() {
  const [cars, setCars] = useState(getCachedOrMockCars);
  const [loadingCars, setLoadingCars] = useState(true);
  const [budget, setBudget] = useState(400);
  const [carType, setCarType] = useState('MPV');
  const [selectedCar, setSelectedCar] = useState(null);
  const [showEnquiryModal, setShowEnquiryModal] = useState(false);
  const [showEnquiriesList, setShowEnquiriesList] = useState(false);
  const [enquiries, setEnquiries] = useState([]);
  const [currentView, setCurrentView] = useState('home');

  const fetchCarsFromBackend = useCallback(async () => {
    try {
      const res = await fetch('/api/cars');
      if (!res.ok) {
        throw new Error(`Server returned status ${res.status}`);
      }
      const data = await res.json();
      let fetchedList = [];
      if (data && data.success && Array.isArray(data.cars) && data.cars.length > 0) {
        fetchedList = data.cars;
      } else if (Array.isArray(data) && data.length > 0) {
        fetchedList = data;
      }

      if (fetchedList.length > 0) {
        setCars(fetchedList);
        try {
          localStorage.setItem('cached_cars_data', JSON.stringify(fetchedList));
        } catch (e) {
          console.error('Failed to save cars to localStorage:', e);
        }
      } else {
        setCars(getCachedOrMockCars());
      }
    } catch (err) {
      console.warn('Backend API unavailable or request failed. Automatically using fallback car data:', err);
      setCars(getCachedOrMockCars());
    } finally {
      setLoadingCars(false);
    }
  }, []);

  useEffect(() => {
    fetchCarsFromBackend();
  }, [fetchCarsFromBackend]);

  const [isLoggedIn, setIsLoggedIn] = useState(() => Boolean(localStorage.getItem('token')));
  const [currentUser, setCurrentUser] = useState(() => {
    try {
      const stored = localStorage.getItem('user');
      return stored ? JSON.parse(stored) : null;
    } catch (e) {
      return null;
    }
  });

  const [adminToken, setAdminToken] = useState(() => localStorage.getItem('adminToken') || '');
  const [adminUser, setAdminUser] = useState(() => {
    try {
      const stored = localStorage.getItem('adminUser');
      return stored ? JSON.parse(stored) : null;
    } catch (e) {
      return null;
    }
  });
  const [showAdminLogin, setShowAdminLogin] = useState(false);

  useEffect(() => {
    const checkHash = () => {
      const hash = window.location.hash;
      const path = window.location.pathname;
      const token = localStorage.getItem('token');
      let user = currentUser;
      if (!user) {
        try {
          const stored = localStorage.getItem('user');
          if (stored) user = JSON.parse(stored);
        } catch (e) {}
      }

      if (hash === '#admin' || path.startsWith('/admin')) {
        setCurrentView('admin');
      } else if (hash === '#account' || hash === '#my-account' || path.startsWith('/account')) {
        if (!token) {
          setCurrentView('account');
        } else if (user?.role === 'admin') {
          setCurrentView('admin');
          window.location.hash = 'admin';
        } else {
          setCurrentView('my-account');
        }
      } else if (hash === '#dashboard' || path.startsWith('/dashboard')) {
        setCurrentView('dashboard');
      }
    };
    checkHash();
    window.addEventListener('hashchange', checkHash);
    return () => window.removeEventListener('hashchange', checkHash);
  }, [currentUser]);

  useEffect(() => {
    try {
      const stored = localStorage.getItem('car_select_enquiries');
      if (stored) {
        setEnquiries(JSON.parse(stored));
      }
    } catch (e) {
      console.error('Failed to load enquiries from local storage', e);
    }
  }, []);

  const saveEnquiries = (updatedList) => {
    setEnquiries(updatedList);
    try {
      localStorage.setItem('car_select_enquiries', JSON.stringify(updatedList));
    } catch (e) {
      console.error('Failed to save enquiries to local storage', e);
    }
  };

  const handleAddEnquiry = (enqData) => {
    const newEnquiry = {
      ...enqData,
      id: `enq-${Date.now()}`,
      status: 'Pending',
      createdAt: new Date().toISOString()
    };
    const updated = [newEnquiry, ...enquiries];
    saveEnquiries(updated);
  };

  const handleDeleteEnquiry = (id) => {
    const updated = enquiries.filter((e) => e.id !== id);
    saveEnquiries(updated);
  };

  const handleResetFilters = () => {
    setBudget(100);
    setCarType('');
  };

  const handleLoginSuccess = (user) => {
    setIsLoggedIn(true);
    setCurrentUser(user);

    const isAdmin = user?.role === 'admin';

    if (isAdmin) {
      const token = localStorage.getItem('token') || '';
      localStorage.setItem('adminToken', token);
      localStorage.setItem('adminUser', JSON.stringify(user));
      setAdminToken(token);
      setAdminUser(user);
      setShowAdminLogin(false);
      setCurrentView('admin');
      window.location.hash = 'admin';
    } else {
      setCurrentView('home');
      if (window.location.hash === '#admin') {
        window.location.hash = '';
      }
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    localStorage.removeItem('adminToken');
    localStorage.removeItem('adminUser');
    setIsLoggedIn(false);
    setCurrentUser(null);
    setAdminToken('');
    setAdminUser(null);
    setShowAdminLogin(false);
    setCurrentView('account');
    if (window.location.hash === '#admin') {
      window.location.hash = '';
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleProfileClick = () => {
    const token = localStorage.getItem('token');
    let user = currentUser;
    if (!user) {
      try {
        const stored = localStorage.getItem('user');
        if (stored) user = JSON.parse(stored);
      } catch (e) {}
    }

    if (!token) {
      setIsLoggedIn(false);
      setCurrentView('account');
    } else if (user?.role === 'admin') {
      handleAdminClick();
    } else {
      setIsLoggedIn(true);
      setCurrentView('my-account');
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleAccountClick = () => {
    const token = localStorage.getItem('token');
    let user = currentUser;
    if (!user) {
      try {
        const stored = localStorage.getItem('user');
        if (stored) user = JSON.parse(stored);
      } catch (e) {}
    }

    if (!token) {
      handleNavigate('account');
    } else if (user?.role === 'admin') {
      handleAdminClick();
    } else {
      handleNavigate('my-account');
    }
  };

  const handleDashboardClick = () => {
    const token = localStorage.getItem('token');
    let user = currentUser;
    if (!user) {
      try {
        const stored = localStorage.getItem('user');
        if (stored) user = JSON.parse(stored);
      } catch (e) {}
    }

    if (!token) {
      setIsLoggedIn(false);
      setCurrentView('account');
    } else if (user?.role === 'admin') {
      handleAdminClick();
    } else {
      setIsLoggedIn(true);
      setCurrentView('my-account');
    }
    if (window.location.hash === '#admin') {
      window.location.hash = '';
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleAdminClick = () => {
    setCurrentView('admin');
    window.location.hash = 'admin';
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNavigate = (view) => {
    setSelectedCar(null);
    const token = localStorage.getItem('token');
    let user = currentUser;
    if (!user) {
      try {
        const stored = localStorage.getItem('user');
        if (stored) user = JSON.parse(stored);
      } catch (e) {}
    }

    if ((view === 'my-account' || view === 'profile') && !token) {
      setCurrentView('account');
    } else if ((view === 'my-account' || view === 'profile') && user?.role === 'admin') {
      setCurrentView('admin');
      window.location.hash = 'admin';
    } else {
      setCurrentView(view);
      if (view === 'my-account') {
        window.location.hash = 'account';
      }
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleGoToHomeCars = () => {
    setSelectedCar(null);
    setCurrentView('home');
    setTimeout(() => {
      const el = document.getElementById('available-cars');
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    }, 100);
  };

  const handleSelectCar = (car) => {
    setSelectedCar(car);
    setCurrentView('browse');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const userRole = currentUser?.role || 'user';

  const headerFooterNavProps = {
    currentView: selectedCar ? 'browse' : currentView,
    isLoggedIn,
    currentUser,
    userRole,
    onHomeClick: () => handleNavigate('home'),
    onSearchClick: () => handleNavigate('browse'),
    onFAQClick: () => handleNavigate('faq'),
    onEnquiriesClick: () => handleNavigate(isLoggedIn ? (userRole === 'admin' ? 'admin' : 'my-account') : 'account'),
    enquiriesCount: enquiries.length,
    onPaymentClick: () => handleNavigate('payment'),
    onAccountClick: handleAccountClick,
    onProfileClick: handleProfileClick,
    onDashboardClick: handleDashboardClick,
    onAdminClick: handleAdminClick,
    onLogoutClick: handleLogout,
    onApplicationClick: () => handleNavigate('application'),
    onTrackApplicationClick: () => handleNavigate('track-application'),
    onCookiePolicyClick: () => handleNavigate('cookie-policy'),
    onPrivacyPolicyClick: () => handleNavigate('privacy-policy'),
    onTermsClick: () => handleNavigate('terms'),
    onContactClick: () => handleNavigate('contact'),
    onMessageUsClick: () => handleNavigate('message-us')
  };

  if (selectedCar) {
    return (
      <CarDetailPage
        car={selectedCar}
        onBack={() => setSelectedCar(null)}
        onApply={() => handleNavigate('application')}
        {...headerFooterNavProps}
        currentView="browse"
      />
    );
  }

  switch (currentView) {
    case 'browse':
      return (
        <BrowseCarsPage
          cars={cars}
          selectedCar={selectedCar}
          initialType={carType}
          initialBudget={budget}
          onEnquire={handleSelectCar}
          onSelectCar={handleSelectCar}
          onGoToHomeCars={handleGoToHomeCars}
          onResetFilters={handleResetFilters}
          onBack={() => handleNavigate('home')}
          {...headerFooterNavProps}
          currentView="browse"
        />
      );

    case 'faq':
      return (
        <FaqPage
          onBack={() => handleNavigate('home')}
          {...headerFooterNavProps}
        />
      );

    case 'payment':
      return (
        <MakePaymentPage
          onBack={() => handleNavigate('home')}
          {...headerFooterNavProps}
        />
      );

    case 'contact':
      return (
        <ContactPage
          onBack={() => handleNavigate('home')}
          {...headerFooterNavProps}
        />
      );

    case 'message-us':
      return (
        <MessageUsPage
          onBack={() => handleNavigate('contact')}
          {...headerFooterNavProps}
        />
      );

    case 'my-account':
    case 'profile':
    case 'account': {
      const hasToken = Boolean(localStorage.getItem('token'));
      let user = currentUser;
      if (!user) {
        try {
          const stored = localStorage.getItem('user');
          if (stored) user = JSON.parse(stored);
        } catch (e) {}
      }

      // Security requirement 7: Protect My Account page.
      // If guest visits /account, profile, or my-account, show Login page.
      if (!hasToken) {
        return (
          <AccountPage
            onBack={() => handleNavigate('home')}
            onCreateAccountClick={() => handleNavigate('create-account')}
            onPaymentClick={() => handleNavigate('payment')}
            isLoggedIn={false}
            currentUser={null}
            initialTab="profile"
            onLoginSuccess={handleLoginSuccess}
            onSignOut={handleLogout}
            {...headerFooterNavProps}
          />
        );
      }

      // Security requirement 7: If an admin visits /account manually, redirect them to /admin.
      if (user?.role === 'admin') {
        const effectiveAdminToken = adminToken || localStorage.getItem('token');
        const effectiveAdminUser = adminUser || currentUser;
        return (
          <AdminLayout
            adminToken={effectiveAdminToken}
            currentUser={effectiveAdminUser}
            onLogout={handleLogout}
            onReturnToSite={() => handleNavigate('home')}
          />
        );
      }

      // Authenticated Normal User: render AccountPage showing User Profile
      return (
        <AccountPage
          onBack={() => handleNavigate('home')}
          onCreateAccountClick={() => handleNavigate('create-account')}
          onPaymentClick={() => handleNavigate('payment')}
          isLoggedIn={true}
          currentUser={user}
          initialTab="profile"
          onLoginSuccess={handleLoginSuccess}
          onSignOut={handleLogout}
          {...headerFooterNavProps}
        />
      );
    }

    case 'create-account':
      return (
        <CreateAccountPage
          onBack={() => handleNavigate('account')}
          onSuccess={(data) => {
            if (data && data.user) {
              handleLoginSuccess(data.user);
            } else {
              handleNavigate('account');
            }
          }}
          {...headerFooterNavProps}
        />
      );

    case 'application':
      return (
        <StartApplicationPage
          onBack={() => handleNavigate('home')}
          onSignInClick={() => handleNavigate('account')}
          onSuccess={() => handleNavigate('track-application')}
          {...headerFooterNavProps}
        />
      );

    case 'track-application':
      return (
        <TrackApplicationPage
          onBack={() => handleNavigate('home')}
          {...headerFooterNavProps}
        />
      );

    case 'cookie-policy':
      return (
        <CookiePolicyPage
          onBack={() => handleNavigate('home')}
          {...headerFooterNavProps}
        />
      );

    case 'privacy-policy':
      return (
        <PrivacyPolicyPage
          onBack={() => handleNavigate('home')}
          {...headerFooterNavProps}
        />
      );

    case 'terms':
      return (
        <TermsAndConditionsPage
          onBack={() => handleNavigate('home')}
          {...headerFooterNavProps}
        />
      );

    case 'admin': {
      const effectiveAdminToken = adminToken || localStorage.getItem('token');
      const effectiveAdminUser = adminUser || currentUser;
      const isAdmin =
        Boolean(effectiveAdminToken) &&
        (effectiveAdminUser && effectiveAdminUser.role === 'admin');

      if (!isLoggedIn || !isAdmin) {
        return (
          <AccountPage
            onBack={() => handleNavigate('home')}
            onLoginSuccess={handleLoginSuccess}
            onSignOut={handleLogout}
            {...headerFooterNavProps}
          />
        );
      }

      return (
        <AdminLayout
          adminToken={effectiveAdminToken}
          currentUser={effectiveAdminUser}
          onLogout={handleLogout}
          onReturnToSite={() => handleNavigate('home')}
        />
      );
    }

    case 'home':
    default:
      return (
        <HomePage
          {...headerFooterNavProps}
          budget={budget}
          setBudget={setBudget}
          carType={carType}
          setCarType={setCarType}
          cars={cars}
          selectedCar={selectedCar}
          showEnquiryModal={showEnquiryModal}
          showEnquiriesList={showEnquiriesList}
          enquiries={enquiries}
          onSearchSubmit={handleGoToHomeCars}
          onEnquire={handleSelectCar}
          onResetFilters={handleResetFilters}
          onCloseEnquiryModal={() => setShowEnquiryModal(false)}
          onSubmitEnquiry={handleAddEnquiry}
          onCloseEnquiriesList={() => setShowEnquiriesList(false)}
          onDeleteEnquiry={handleDeleteEnquiry}
          onNavigate={handleNavigate}
        />
      );
  }
}
