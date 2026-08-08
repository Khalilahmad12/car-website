import React, { useState, useEffect } from 'react';
import { User, Lock, Save, CheckCircle2, ShieldAlert } from 'lucide-react';

export default function SettingsPage({ adminToken, currentUser }) {
  const [profile, setProfile] = useState({
    firstName: '',
    lastName: '',
    email: '',
  });

  const [passwordData, setPasswordData] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: '',
  });

  const [profileMessage, setProfileMessage] = useState('');
  const [passwordMessage, setPasswordMessage] = useState('');
  const [passwordError, setPasswordError] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (currentUser) {
      setProfile({
        firstName: currentUser.firstName || 'Administrator',
        lastName: currentUser.lastName || 'User',
        email: currentUser.email || 'admin@r2buycar.com',
      });
    }
  }, [currentUser]);

  const handlePasswordChange = async (e) => {
    e.preventDefault();
    setPasswordMessage('');
    setPasswordError('');

    if (passwordData.newPassword !== passwordData.confirmPassword) {
      setPasswordError('New password and confirm password do not match');
      return;
    }

    if (passwordData.newPassword.length < 8) {
      setPasswordError('New password must be at least 8 characters long');
      return;
    }

    setLoading(true);
    try {
      const res = await fetch('/api/admin/change-password', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${adminToken}`,
        },
        body: JSON.stringify({
          currentPassword: passwordData.currentPassword,
          newPassword: passwordData.newPassword,
        }),
      });

      const data = await res.json();
      if (data.success) {
        setPasswordMessage('Password updated successfully');
        setPasswordData({ currentPassword: '', newPassword: '', confirmPassword: '' });
      } else {
        setPasswordError(data.message || 'Failed to update password');
      }
    } catch (err) {
      setPasswordError('An error occurred while updating password');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-8 max-w-4xl">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-black text-[#11223f] tracking-tight">System & Account Settings</h1>
        <p className="text-slate-500 text-sm mt-1">Manage administrator profile details and account security credentials</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Admin Profile Details */}
        <div className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-xs space-y-5">
          <div className="flex items-center gap-3 border-b border-slate-100 pb-4">
            <div className="p-2.5 bg-indigo-50 rounded-xl text-indigo-600">
              <User className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base font-extrabold text-[#11223f]">Admin Profile</h2>
              <p className="text-xs text-slate-400">Current administrator details</p>
            </div>
          </div>

          <div className="space-y-4 text-xs font-semibold">
            <div>
              <label className="block text-slate-500 mb-1 font-bold">First Name</label>
              <input
                type="text"
                disabled
                value={profile.firstName}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5 text-slate-700 outline-none"
              />
            </div>
            <div>
              <label className="block text-slate-500 mb-1 font-bold">Last Name</label>
              <input
                type="text"
                disabled
                value={profile.lastName}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5 text-slate-700 outline-none"
              />
            </div>
            <div>
              <label className="block text-slate-500 mb-1 font-bold">Email Address</label>
              <input
                type="email"
                disabled
                value={profile.email}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5 text-slate-700 outline-none"
              />
            </div>
            <div className="pt-2">
              <span className="inline-flex items-center px-3 py-1 bg-purple-100 text-purple-800 rounded-full text-xs font-bold border border-purple-200">
                System Administrator Privileges Active
              </span>
            </div>
          </div>
        </div>

        {/* Change Password Form */}
        <div className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-xs space-y-5">
          <div className="flex items-center gap-3 border-b border-slate-100 pb-4">
            <div className="p-2.5 bg-rose-50 rounded-xl text-rose-600">
              <Lock className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base font-extrabold text-[#11223f]">Change Password</h2>
              <p className="text-xs text-slate-400">Update security access password</p>
            </div>
          </div>

          {passwordMessage && (
            <div className="p-3 bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-xl text-xs font-bold flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
              <span>{passwordMessage}</span>
            </div>
          )}

          {passwordError && (
            <div className="p-3 bg-rose-50 border border-rose-200 text-rose-800 rounded-xl text-xs font-bold flex items-center gap-2">
              <ShieldAlert className="w-4 h-4 text-rose-600 shrink-0" />
              <span>{passwordError}</span>
            </div>
          )}

          <form onSubmit={handlePasswordChange} className="space-y-4 text-xs font-semibold">
            <div>
              <label className="block text-slate-500 mb-1 font-bold">Current Password</label>
              <input
                type="password"
                required
                value={passwordData.currentPassword}
                onChange={(e) => setPasswordData({ ...passwordData, currentPassword: e.target.value })}
                placeholder="••••••••"
                className="w-full bg-slate-50 border border-slate-200 focus:border-[#8cc63f] rounded-xl p-2.5 text-slate-800 outline-none"
              />
            </div>
            <div>
              <label className="block text-slate-500 mb-1 font-bold">New Password</label>
              <input
                type="password"
                required
                value={passwordData.newPassword}
                onChange={(e) => setPasswordData({ ...passwordData, newPassword: e.target.value })}
                placeholder="••••••••"
                className="w-full bg-slate-50 border border-slate-200 focus:border-[#8cc63f] rounded-xl p-2.5 text-slate-800 outline-none"
              />
            </div>
            <div>
              <label className="block text-slate-500 mb-1 font-bold">Confirm New Password</label>
              <input
                type="password"
                required
                value={passwordData.confirmPassword}
                onChange={(e) => setPasswordData({ ...passwordData, confirmPassword: e.target.value })}
                placeholder="••••••••"
                className="w-full bg-slate-50 border border-slate-200 focus:border-[#8cc63f] rounded-xl p-2.5 text-slate-800 outline-none"
              />
            </div>

            <div className="pt-2">
              <button
                type="submit"
                disabled={loading}
                className="w-full bg-[#11223f] hover:bg-[#1a3258] text-white font-extrabold py-2.5 rounded-xl text-xs flex items-center justify-center gap-2 cursor-pointer shadow-xs transition-colors"
              >
                <Save className="w-4 h-4 text-[#8cc63f]" />
                {loading ? 'Updating...' : 'Update Password'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
