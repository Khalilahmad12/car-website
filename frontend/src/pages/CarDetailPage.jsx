import React from 'react';
import Header from '../modules/layout/Header';
import Footer from '../modules/layout/Footer';
import CarDetailSection from '../modules/car-detail/CarDetailSection';

export default function CarDetailPage({
  car,
  onBack,
  onApply,
  onNavigate,
  user,
  onLogout,
  userRole,
  currentView
}) {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Header
        onNavigate={onNavigate}
        user={user}
        onLogout={onLogout}
        userRole={userRole}
        currentView={currentView}
      />
      <main className="flex-1 pt-0">
        <CarDetailSection
          car={car}
          onBack={onBack}
          onApply={onApply}
        />
      </main>
      <Footer onNavigate={onNavigate} />
    </div>
  );
}