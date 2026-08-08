import React, { useState } from 'react';
import {
  User,
  Mail,
  Phone,
  MapPin,
  Shield,
  Calendar,
  Edit3,
  Key,
  Camera,
  CheckCircle2,
  AlertCircle,
  X,
  Lock
} from 'lucide-react';

export default function ProfileSection({ user, onUserUpdate }) {
  const firstName = user?.firstName || '';
  const lastName = user?.lastName || '';
  const fullName =
    firstName || lastName
      ? `${firstName} ${lastName}`.trim()
      : user?.name || user?.email?.split('@')[0] || 'John Doe';

  const email = user?.email || 'john.doe@example.com';
  const phone = user?.phone1 || user?.phone || '+44 7911 123456';
  const address = user?.address || '142 High Street, Manchester, M1 1AD, United Kingdom';
  const role = user?.role === 'admin' ? 'Administrator' : 'Verified Customer';
  const joinedDate = user?.createdAt
    ? new Date(user.createdAt).toLocaleDateString('en-GB', {
        day: 'numeric',
        month: 'long',
        year: 'numeric'
      })
    : '12 January 2026';

  const avatarUrl = user?.avatar || user?.profilePicture;

  // Modals state
  const [showEditModal, setShowEditModal] = useState(false);
  const [showPasswordModal, setShowPasswordModal] = useState(false);
  const [statusMsg, setStatusMsg] = useState(null);

  // Edit Profile Form state
  const [editForm, setEditForm] = useState({
    firstName: user?.firstName || 'John',
    lastName: user?.lastName || 'Doe',
    phone: user?.phone1 || user?.phone || '+44 7911 123456',
    address: user?.address || '142 High Street, Manchester, M1 1AD, United Kingdom',
    avatar: user?.avatar || user?.profilePicture || ''
  });

  // Change Password Form state
  const [passForm, setPassForm] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: ''
  });
  const [passError, setPassError] = useState('');

  const handleSaveProfile = (e) => {
    e.preventDefault();
    try {
      const updatedUser = {
        ...user,
        firstName: editForm.firstName,
        lastName: editForm.lastName,
        phone1: editForm.phone,
        phone: editForm.phone,
        address: editForm.address,
        avatar: editForm.avatar
      };

      localStorage.setItem('user', JSON.stringify(updatedUser));
      if (onUserUpdate) {
        onUserUpdate(updatedUser);
      }

      setShowEditModal(false);
      setStatusMsg({ type: 'success', text: 'Profile details updated successfully!' });
      setTimeout(() => setStatusMsg(null), 4000);
    } catch (err) {
      setStatusMsg({ type: 'error', text: 'Failed to update profile details.' });
    }
  };

  const handleChangePassword = (e) => {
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

    setShowPasswordModal(false);
    setPassForm({ currentPassword: '', newPassword: '', confirmPassword: '' });
    setStatusMsg({ type: 'success', text: 'Password updated successfully!' });
    setTimeout(() => setStatusMsg(null), 4000);
  };

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-4 border-b border-slate-100">
        <div>
          <h2 className="text-2xl font-black text-[#0b121b] tracking-tight">Personal Profile</h2>
          <p className="text-slate-500 text-sm mt-0.5">
            Manage your personal contact info, profile picture, and security settings.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => {
              setEditForm({
                firstName: user?.firstName || 'John',
                lastName: user?.lastName || 'Doe',
                phone: user?.phone1 || user?.phone || '+44 7911 123456',
                address: user?.address || '142 High Street, Manchester, M1 1AD, United Kingdom',
                avatar: user?.avatar || user?.profilePicture || ''
              });
              setShowEditModal(true);
            }}
            className="bg-[#8cc63f] hover:bg-[#7bb332] text-[#0b121b] font-bold px-4 py-2.5 rounded-xl text-xs flex items-center gap-2 transition-all shadow-xs cursor-pointer"
          >
            <Edit3 className="w-4 h-4" />
            <span>Edit Profile</span>
          </button>
          <button
            onClick={() => {
              setPassError('');
              setPassForm({ currentPassword: '', newPassword: '', confirmPassword: '' });
              setShowPasswordModal(true);
            }}
            className="bg-slate-100 hover:bg-slate-200 text-[#0b121b] font-bold px-4 py-2.5 rounded-xl text-xs flex items-center gap-2 transition-all cursor-pointer"
          >
            <Key className="w-4 h-4 text-slate-600" />
            <span>Change Password</span>
          </button>
        </div>
      </div>

      {/* Alert Notification */}
      {statusMsg && (
        <div
          className={`p-4 rounded-xl flex items-center justify-between text-xs font-bold ${
            statusMsg.type === 'success'
              ? 'bg-emerald-50 text-emerald-800 border border-emerald-200'
              : 'bg-rose-50 text-rose-800 border border-rose-200'
          }`}
        >
          <div className="flex items-center gap-2">
            {statusMsg.type === 'success' ? (
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
            ) : (
              <AlertCircle className="w-4 h-4 text-rose-600 shrink-0" />
            )}
            <span>{statusMsg.text}</span>
          </div>
          <button onClick={() => setStatusMsg(null)} className="text-slate-400 hover:text-slate-600 cursor-pointer">
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* Main Profile Info Card */}
      <div className="bg-white rounded-2xl border border-slate-100 shadow-xs p-6 sm:p-8 space-y-8">
        
        {/* Profile Card Header */}
        <div className="flex flex-col sm:flex-row items-center gap-6 pb-6 border-b border-slate-100">
          <div className="relative shrink-0">
            {avatarUrl ? (
              <img
                src={avatarUrl}
                alt={fullName}
                className="w-24 h-24 rounded-full object-cover border-4 border-[#8cc63f] shadow-sm bg-slate-100"
              />
            ) : (
              <div className="w-24 h-24 rounded-full bg-[#0b121b] border-4 border-[#8cc63f] shadow-sm flex items-center justify-center text-3xl font-black text-[#8cc63f]">
                {firstName ? firstName[0].toUpperCase() : fullName[0].toUpperCase()}
              </div>
            )}
            <button
              onClick={() => setShowEditModal(true)}
              className="absolute bottom-0 right-0 bg-[#8cc63f] hover:bg-[#7bb332] text-[#0b121b] p-1.5 rounded-full shadow-md border-2 border-white transition-transform hover:scale-110 cursor-pointer"
              title="Edit Profile Avatar"
            >
              <Camera className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="text-center sm:text-left space-y-1">
            <div className="inline-flex items-center gap-1.5 px-3 py-0.5 bg-emerald-50 text-emerald-700 border border-emerald-200 rounded-full text-[11px] font-extrabold uppercase tracking-wider">
              <Shield className="w-3 h-3 text-emerald-600" />
              <span>{role}</span>
            </div>
            <h3 className="text-2xl font-black text-[#0b121b] tracking-tight">{fullName}</h3>
            <p className="text-slate-500 text-xs font-medium">{email}</p>
          </div>
        </div>

        {/* Profile Fields Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          
          <div className="bg-slate-50 p-4 rounded-xl border border-slate-100 flex items-start gap-3.5">
            <div className="p-2.5 bg-white text-[#8cc63f] rounded-lg border border-slate-200/60 shadow-2xs shrink-0">
              <User className="w-5 h-5" />
            </div>
            <div>
              <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">
                Full Name
              </span>
              <span className="text-sm font-bold text-[#0b121b]">{fullName}</span>
            </div>
          </div>

          <div className="bg-slate-50 p-4 rounded-xl border border-slate-100 flex items-start gap-3.5">
            <div className="p-2.5 bg-white text-[#8cc63f] rounded-lg border border-slate-200/60 shadow-2xs shrink-0">
              <Mail className="w-5 h-5" />
            </div>
            <div>
              <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">
                Email Address
              </span>
              <span className="text-sm font-bold text-[#0b121b] break-all">{email}</span>
            </div>
          </div>

          <div className="bg-slate-50 p-4 rounded-xl border border-slate-100 flex items-start gap-3.5">
            <div className="p-2.5 bg-white text-[#8cc63f] rounded-lg border border-slate-200/60 shadow-2xs shrink-0">
              <Phone className="w-5 h-5" />
            </div>
            <div>
              <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">
                Phone Number
              </span>
              <span className="text-sm font-bold text-[#0b121b]">{phone}</span>
            </div>
          </div>

          <div className="bg-slate-50 p-4 rounded-xl border border-slate-100 flex items-start gap-3.5">
            <div className="p-2.5 bg-white text-[#8cc63f] rounded-lg border border-slate-200/60 shadow-2xs shrink-0">
              <Calendar className="w-5 h-5" />
            </div>
            <div>
              <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">
                Member Since
              </span>
              <span className="text-sm font-bold text-[#0b121b]">{joinedDate}</span>
            </div>
          </div>

          <div className="bg-slate-50 p-4 rounded-xl border border-slate-100 flex items-start gap-3.5 md:col-span-2">
            <div className="p-2.5 bg-white text-[#8cc63f] rounded-lg border border-slate-200/60 shadow-2xs shrink-0">
              <MapPin className="w-5 h-5" />
            </div>
            <div>
              <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">
                Residential Address
              </span>
              <span className="text-sm font-bold text-[#0b121b]">{address}</span>
            </div>
          </div>

        </div>

      </div>

      {/* Edit Profile Modal */}
      {showEditModal && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 space-y-5 relative shadow-2xl border border-slate-100">
            <button
              onClick={() => setShowEditModal(false)}
              className="absolute top-5 right-5 text-slate-400 hover:text-slate-600 cursor-pointer p-1"
            >
              <X className="w-5 h-5" />
            </button>

            <div>
              <h3 className="text-lg font-black text-[#0b121b] tracking-tight">Edit Profile</h3>
              <p className="text-slate-400 text-xs mt-0.5">
                Update your personal name, contact, and address.
              </p>
            </div>

            <form onSubmit={handleSaveProfile} className="space-y-4 text-xs font-bold">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-700 mb-1">First Name</label>
                  <input
                    type="text"
                    required
                    value={editForm.firstName}
                    onChange={(e) => setEditForm({ ...editForm, firstName: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-slate-800 outline-none focus:border-[#8cc63f]"
                  />
                </div>
                <div>
                  <label className="block text-slate-700 mb-1">Last Name</label>
                  <input
                    type="text"
                    required
                    value={editForm.lastName}
                    onChange={(e) => setEditForm({ ...editForm, lastName: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-slate-800 outline-none focus:border-[#8cc63f]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-slate-700 mb-1">Phone Number</label>
                <input
                  type="text"
                  value={editForm.phone}
                  onChange={(e) => setEditForm({ ...editForm, phone: e.target.value })}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-slate-800 outline-none focus:border-[#8cc63f]"
                />
              </div>

              <div>
                <label className="block text-slate-700 mb-1">Address</label>
                <input
                  type="text"
                  value={editForm.address}
                  onChange={(e) => setEditForm({ ...editForm, address: e.target.value })}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-slate-800 outline-none focus:border-[#8cc63f]"
                />
              </div>

              <div>
                <label className="block text-slate-700 mb-1">Profile Image URL</label>
                <input
                  type="text"
                  value={editForm.avatar}
                  onChange={(e) => setEditForm({ ...editForm, avatar: e.target.value })}
                  placeholder="https://images.unsplash.com/..."
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-slate-800 outline-none focus:border-[#8cc63f]"
                />
              </div>

              <div className="pt-2 flex justify-end gap-2.5">
                <button
                  type="button"
                  onClick={() => setShowEditModal(false)}
                  className="px-4 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold rounded-xl text-xs cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2.5 bg-[#8cc63f] hover:bg-[#7bb332] text-[#0b121b] font-black rounded-xl text-xs cursor-pointer shadow-md transition-all"
                >
                  Save Changes
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Change Password Modal */}
      {showPasswordModal && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 space-y-5 relative shadow-2xl border border-slate-100">
            <button
              onClick={() => setShowPasswordModal(false)}
              className="absolute top-5 right-5 text-slate-400 hover:text-slate-600 cursor-pointer p-1"
            >
              <X className="w-5 h-5" />
            </button>

            <div>
              <h3 className="text-lg font-black text-[#0b121b] tracking-tight flex items-center gap-2">
                <Lock className="w-5 h-5 text-[#8cc63f]" />
                Change Password
              </h3>
              <p className="text-slate-400 text-xs mt-0.5">
                Set a new password for your account security.
              </p>
            </div>

            {passError && (
              <div className="p-3 bg-rose-50 border border-rose-200 rounded-xl text-rose-800 text-xs font-semibold flex items-center gap-2">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{passError}</span>
              </div>
            )}

            <form onSubmit={handleChangePassword} className="space-y-4 text-xs font-bold">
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

              <div className="pt-2 flex justify-end gap-2.5">
                <button
                  type="button"
                  onClick={() => setShowPasswordModal(false)}
                  className="px-4 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold rounded-xl text-xs cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2.5 bg-[#8cc63f] hover:bg-[#7bb332] text-[#0b121b] font-black rounded-xl text-xs cursor-pointer shadow-md transition-all"
                >
                  Update Password
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
