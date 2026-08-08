import React, { useState } from 'react';
import {
  LayoutDashboard,
  FileText,
  Car,
  Users,
  CreditCard,
  Calendar,
  Settings,
  LogOut,
  ExternalLink,
  Menu,
  X,
  Shield,
  User as UserIcon,
} from 'lucide-react';

import DashboardPage from './pages/DashboardPage';
import ApplicationsPage from './pages/ApplicationsPage';
import CarsPage from './pages/CarsPage';
import UsersPage from './pages/UsersPage';
import PaymentsPage from './pages/PaymentsPage';
import PickupSchedulePage from './pages/PickupSchedulePage';
import SettingsPage from './pages/SettingsPage';

export default function AdminLayout({ adminToken, currentUser, onLogout, onReturnToSite }) {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);

  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: <LayoutDashboard className="w-4 h-4" /> },
    { id: 'applications', label: 'Applications', icon: <FileText className="w-4 h-4" /> },
    { id: 'cars', label: 'Cars', icon: <Car className="w-4 h-4" /> },
    { id: 'users', label: 'Users', icon: <Users className="w-4 h-4" /> },
    { id: 'payments', label: 'Payments', icon: <CreditCard className="w-4 h-4" /> },
    { id: 'pickup', label: 'Pickup Schedule', icon: <Calendar className="w-4 h-4" /> },
    { id: 'settings', label: 'Settings', icon: <Settings className="w-4 h-4" /> },
  ];

  const renderActivePage = () => {
    switch (activeTab) {
      case 'dashboard':
        return <DashboardPage adminToken={adminToken} onNavigate={setActiveTab} />;
      case 'applications':
        return <ApplicationsPage adminToken={adminToken} />;
      case 'cars':
        return <CarsPage adminToken={adminToken} />;
      case 'users':
        return <UsersPage adminToken={adminToken} />;
      case 'payments':
        return <PaymentsPage adminToken={adminToken} />;
      case 'pickup':
        return <PickupSchedulePage adminToken={adminToken} />;
      case 'settings':
        return <SettingsPage adminToken={adminToken} currentUser={currentUser} />;
      default:
        return <DashboardPage adminToken={adminToken} onNavigate={setActiveTab} />;
    }
  };

  return (
    <div className="min-h-screen bg-slate-100 font-sans flex flex-col md:flex-row text-slate-800">
      {/* Mobile Top Navigation Header */}
      <div className="md:hidden bg-[#11223f] text-white p-4 flex items-center justify-between sticky top-0 z-40 shadow-md">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-[#8cc63f] flex items-center justify-center font-black text-[#11223f]">
            R2
          </div>
          <span className="font-extrabold text-base tracking-tight text-white">R2 BuyCar Admin</span>
        </div>
        <button
          onClick={() => setMobileSidebarOpen(!mobileSidebarOpen)}
          className="p-2 text-slate-300 hover:text-white cursor-pointer"
        >
          {mobileSidebarOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Left Sidebar */}
      <aside
        className={`fixed md:sticky top-0 inset-y-0 left-0 z-50 w-64 bg-[#11223f] text-slate-300 flex flex-col transition-transform duration-200 ease-in-out md:translate-x-0 ${
          mobileSidebarOpen ? 'translate-x-0' : '-translate-x-full'
        } h-screen shrink-0 border-r border-slate-800`}
      >
        {/* Brand Header */}
        <div className="p-6 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-[#8cc63f] flex items-center justify-center font-black text-[#11223f] text-lg shadow-sm">
              R2
            </div>
            <div>
              <div className="font-extrabold text-white text-sm tracking-tight">R2 BuyCar</div>
              <div className="text-[10px] font-bold text-[#8cc63f] uppercase tracking-wider">Admin Panel</div>
            </div>
          </div>
          <button
            onClick={() => setMobileSidebarOpen(false)}
            className="md:hidden text-slate-400 hover:text-white cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Navigation Menu */}
        <nav className="flex-1 px-4 py-6 space-y-1.5 overflow-y-auto">
          {menuItems.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => {
                  setActiveTab(item.id);
                  setMobileSidebarOpen(false);
                }}
                className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                  isActive
                    ? 'bg-[#8cc63f] text-[#11223f] shadow-sm'
                    : 'text-slate-300 hover:bg-slate-800/80 hover:text-white'
                }`}
              >
                {item.icon}
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Sidebar Footer */}
        <div className="p-4 border-t border-slate-800 space-y-2">
          <button
            onClick={onReturnToSite}
            className="w-full flex items-center justify-center gap-2 px-3 py-2 bg-slate-800/80 hover:bg-slate-800 text-slate-200 hover:text-white rounded-xl text-xs font-bold cursor-pointer transition-colors"
          >
            <ExternalLink className="w-3.5 h-3.5" />
            Public Website
          </button>
          <button
            onClick={onLogout}
            className="w-full flex items-center justify-center gap-2 px-3 py-2 bg-rose-500/10 hover:bg-rose-500/20 text-rose-400 rounded-xl text-xs font-bold cursor-pointer transition-colors"
          >
            <LogOut className="w-3.5 h-3.5" />
            Logout
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top Header */}
        <header className="hidden md:flex bg-white border-b border-slate-200 px-8 py-4 items-center justify-between sticky top-0 z-30 shadow-2xs">
          <div className="flex items-center gap-2 text-xs font-bold text-slate-500">
            <Shield className="w-4 h-4 text-[#8cc63f]" />
            <span className="text-[#11223f]">Admin Dashboard</span>
            <span>/</span>
            <span className="capitalize text-slate-700">{activeTab}</span>
          </div>

          <div className="flex items-center gap-4">
            <button
              onClick={onReturnToSite}
              className="text-xs font-bold text-slate-600 hover:text-[#11223f] flex items-center gap-1.5 cursor-pointer bg-slate-100 hover:bg-slate-200 px-3 py-1.5 rounded-lg transition-colors"
            >
              <ExternalLink className="w-3.5 h-3.5" /> View Main Site
            </button>

            <div className="h-6 w-px bg-slate-200" />

            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-full bg-[#11223f] text-[#8cc63f] flex items-center justify-center font-black text-xs">
                {currentUser?.firstName ? currentUser.firstName[0] : 'A'}
              </div>
              <div className="text-left text-xs">
                <div className="font-extrabold text-[#11223f]">
                  {currentUser?.firstName ? `${currentUser.firstName} ${currentUser.lastName || ''}` : 'Administrator'}
                </div>
                <div className="text-[10px] text-slate-400 font-semibold">{currentUser?.email || 'admin@r2buycar.com'}</div>
              </div>
            </div>
          </div>
        </header>

        {/* Page Content Container */}
        <main className="flex-1 p-6 md:p-10 max-w-7xl w-full mx-auto">{renderActivePage()}</main>
      </div>
    </div>
  );
}
