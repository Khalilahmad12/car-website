import React, { useState } from 'react';
import { Settings, Lock, Bell, Shield, CheckCircle2, AlertCircle, Save } from 'lucide-react';

export default function SettingsSection() {
  const [passForm, setPassForm] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: ''
  });

  const [notifications, setNotifications] = useState({
    emailInvoices: true,
    smsPaymentAlerts: true,
    applicationStatusUpdates: true,
    promotionalOffers: false
  });

  const [statusMsg, setStatusMsg] = useState(null);
  const [passError, setPassError] = useState('');

  const handlePasswordSubmit = (e) => {
    e.preventDefault();
    setPassError('');

    if (!passForm.currentPassword) {
      setPassError('Current password is required');
      return;
    }
    if (passForm.newPassword.length < 6) {
      setPassError('New password must be at least 6 characters');
      return;
    }
    if (passForm.newPassword !== passForm.confirmPassword) {
      setPassError('New passwords do not match');
      return;
    }

    setPassForm({ currentPassword: '', newPassword: '', confirmPassword: '' });
    setStatusMsg({ type: 'success', text: 'Password successfully updated!' });
    setTimeout(() => setStatusMsg(null), 4000);
  };

  const handleToggleNotif = (key) => {
    setNotifications((prev) => ({ ...prev, [key]: !prev[key] }));
    setStatusMsg({ type: 'success', text: 'Notification preferences updated!' });
    setTimeout(() => setStatusMsg(null), 3000);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-4 border-b border-slate-100">
        <div>
          <h2 className="text-2xl font-black text-[#0b121b] tracking-tight">Account Settings</h2>
          <p className="text-slate-500 text-sm mt-0.5">
            Manage your password security and notification preferences.
          </p>
        </div>
      </div>

      {statusMsg && (
        <div
          className={`p-4 rounded-xl flex items-center justify-between text-xs font-bold ${
            statusMsg.type === 'success'
              ? 'bg-emerald-50 text-emerald-800 border border-emerald-200'
              : 'bg-rose-50 text-rose-800 border border-rose-200'
          }`}
        >
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
            <span>{statusMsg.text}</span>
          </div>
        </div>
      )}

      {/* Change Password Card */}
      <div className="bg-white rounded-2xl border border-slate-100 shadow-xs p-6 sm:p-8 space-y-6">
        <div className="flex items-center gap-3">
          <div className="p-2.5 bg-slate-100 text-[#0b121b] rounded-xl">
            <Lock className="w-5 h-5 text-[#8cc63f]" />
          </div>
          <div>
            <h3 className="text-lg font-black text-[#0b121b]">Security & Password</h3>
            <p className="text-slate-500 text-xs">Update your login credentials.</p>
          </div>
        </div>

        {passError && (
          <div className="p-3 bg-rose-50 border border-rose-200 text-rose-800 text-xs font-bold rounded-xl flex items-center gap-2">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{passError}</span>
          </div>
        )}

        <form onSubmit={handlePasswordSubmit} className="space-y-4 text-xs font-bold max-w-md">
          <div>
            <label className="block text-slate-700 mb-1">Current Password *</label>
            <input
              type="password"
              required
              value={passForm.currentPassword}
              onChange={(e) => setPassForm({ ...passForm, currentPassword: e.target.value })}
              placeholder="••••••••"
              className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-slate-800 outline-none focus:border-[#8cc63f]"
            />
          </div>

          <div>
            <label className="block text-slate-700 mb-1">New Password *</label>
            <input
              type="password"
              required
              value={passForm.newPassword}
              onChange={(e) => setPassForm({ ...passForm, newPassword: e.target.value })}
              placeholder="At least 6 characters"
              className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-slate-800 outline-none focus:border-[#8cc63f]"
            />
          </div>

          <div>
            <label className="block text-slate-700 mb-1">Confirm New Password *</label>
            <input
              type="password"
              required
              value={passForm.confirmPassword}
              onChange={(e) => setPassForm({ ...passForm, confirmPassword: e.target.value })}
              placeholder="Re-enter new password"
              className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-slate-800 outline-none focus:border-[#8cc63f]"
            />
          </div>

          <button
            type="submit"
            className="bg-[#0b121b] hover:bg-[#1a283a] text-white font-extrabold px-5 py-2.5 rounded-xl text-xs flex items-center gap-2 cursor-pointer shadow-xs transition-colors"
          >
            <Save className="w-4 h-4 text-[#8cc63f]" />
            <span>Update Password</span>
          </button>
        </form>
      </div>

      {/* Notification Preferences Card */}
      <div className="bg-white rounded-2xl border border-slate-100 shadow-xs p-6 sm:p-8 space-y-6">
        <div className="flex items-center gap-3">
          <div className="p-2.5 bg-slate-100 text-[#0b121b] rounded-xl">
            <Bell className="w-5 h-5 text-[#8cc63f]" />
          </div>
          <div>
            <h3 className="text-lg font-black text-[#0b121b]">Notification Preferences</h3>
            <p className="text-slate-500 text-xs">Choose how we communicate updates and receipts to you.</p>
          </div>
        </div>

        <div className="divide-y divide-slate-100">
          
          <div className="py-3.5 flex items-center justify-between">
            <div>
              <h4 className="text-xs font-extrabold text-[#0b121b]">Email Monthly Statements & Receipts</h4>
              <p className="text-[11px] text-slate-500">Receive automatic PDF invoices on payment dates.</p>
            </div>
            <button
              type="button"
              onClick={() => handleToggleNotif('emailInvoices')}
              className={`w-11 h-6 flex items-center rounded-full p-1 cursor-pointer transition-colors ${
                notifications.emailInvoices ? 'bg-[#8cc63f]' : 'bg-slate-200'
              }`}
            >
              <div
                className={`bg-white w-4 h-4 rounded-full shadow-md transform transition-transform ${
                  notifications.emailInvoices ? 'translate-x-5' : 'translate-x-0'
                }`}
              />
            </button>
          </div>

          <div className="py-3.5 flex items-center justify-between">
            <div>
              <h4 className="text-xs font-extrabold text-[#0b121b]">SMS Payment Reminders</h4>
              <p className="text-[11px] text-slate-500">Get text notifications 3 days before Direct Debit dates.</p>
            </div>
            <button
              type="button"
              onClick={() => handleToggleNotif('smsPaymentAlerts')}
              className={`w-11 h-6 flex items-center rounded-full p-1 cursor-pointer transition-colors ${
                notifications.smsPaymentAlerts ? 'bg-[#8cc63f]' : 'bg-slate-200'
              }`}
            >
              <div
                className={`bg-white w-4 h-4 rounded-full shadow-md transform transition-transform ${
                  notifications.smsPaymentAlerts ? 'translate-x-5' : 'translate-x-0'
                }`}
              />
            </button>
          </div>

          <div className="py-3.5 flex items-center justify-between">
            <div>
              <h4 className="text-xs font-extrabold text-[#0b121b]">Application Status Updates</h4>
              <p className="text-[11px] text-slate-500">Alerts regarding underwriting approvals and vehicle prep.</p>
            </div>
            <button
              type="button"
              onClick={() => handleToggleNotif('applicationStatusUpdates')}
              className={`w-11 h-6 flex items-center rounded-full p-1 cursor-pointer transition-colors ${
                notifications.applicationStatusUpdates ? 'bg-[#8cc63f]' : 'bg-slate-200'
              }`}
            >
              <div
                className={`bg-white w-4 h-4 rounded-full shadow-md transform transition-transform ${
                  notifications.applicationStatusUpdates ? 'translate-x-5' : 'translate-x-0'
                }`}
              />
            </button>
          </div>

        </div>
      </div>
    </div>
  );
}
