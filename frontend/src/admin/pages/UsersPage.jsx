import React, { useState, useEffect } from 'react';
import { Search, Shield, User, UserX, UserCheck, Eye, X } from 'lucide-react';

export default function UsersPage({ adminToken }) {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [selectedUser, setSelectedUser] = useState(null);

  const fetchUsers = async () => {
    setLoading(true);
    try {
      const url = new URL('/api/admin/users', window.location.origin);
      if (search) url.searchParams.append('search', search);

      const res = await fetch(url.toString(), {
        headers: { Authorization: `Bearer ${adminToken}` },
      });
      const data = await res.json();
      if (data.success && data.users) {
        setUsers(data.users);
      }
    } catch (err) {
      console.error('Error fetching users:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, [adminToken]);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    fetchUsers();
  };

  const handleToggleUserStatus = async (user) => {
    const id = user._id || user.id;
    try {
      const res = await fetch(`/api/admin/users/${id}/status`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${adminToken}`,
        },
        body: JSON.stringify({ isActive: user.isActive === false }),
      });
      const data = await res.json();
      if (data.success) {
        fetchUsers();
        if (selectedUser && (selectedUser._id || selectedUser.id) === id) {
          setSelectedUser(data.user);
        }
      }
    } catch (err) {
      console.error('Error toggling user status:', err);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-black text-[#11223f] tracking-tight">User Account Directory</h1>
        <p className="text-slate-500 text-sm mt-1">Manage user profiles, permissions, and account status</p>
      </div>

      {/* Search Bar */}
      <div className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-xs flex items-center">
        <form onSubmit={handleSearchSubmit} className="relative w-full max-w-md">
          <Search className="w-4 h-4 absolute left-3.5 top-3 text-slate-400" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by name or email address..."
            className="w-full bg-slate-50 border border-slate-200 focus:border-[#8cc63f] rounded-xl pl-10 pr-4 py-2 text-slate-800 text-xs font-semibold outline-none transition-colors"
          />
        </form>
      </div>

      {/* Users Table */}
      <div className="bg-white rounded-2xl border border-slate-200/80 shadow-xs overflow-hidden">
        {loading ? (
          <div className="p-12 text-center text-slate-500 text-sm font-semibold">Loading user accounts...</div>
        ) : users.length === 0 ? (
          <div className="p-12 text-center text-slate-500 text-sm font-semibold">No users found.</div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 text-slate-500 font-bold uppercase tracking-wider border-b border-slate-200">
                <tr>
                  <th className="px-6 py-4">Full Name</th>
                  <th className="px-6 py-4">Email Address</th>
                  <th className="px-6 py-4">Phone</th>
                  <th className="px-6 py-4">Role</th>
                  <th className="px-6 py-4">Status</th>
                  <th className="px-6 py-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 font-medium text-slate-700">
                {users.map((user) => {
                  const userId = user._id || user.id;
                  return (
                    <tr key={userId} className="hover:bg-slate-50/80 transition-colors">
                      <td className="px-6 py-4 font-bold text-[#11223f]">
                        {user.firstName} {user.lastName}
                      </td>
                      <td className="px-6 py-4 text-slate-600">{user.email}</td>
                      <td className="px-6 py-4 text-slate-500">{user.phone1 || 'N/A'}</td>
                      <td className="px-6 py-4">
                        <span
                          className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-bold ${
                            user.role === 'admin'
                              ? 'bg-purple-100 text-purple-800 border border-purple-200'
                              : 'bg-slate-100 text-slate-700 border border-slate-200'
                          }`}
                        >
                          {user.role || 'user'}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <span
                          className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-bold border ${
                            user.isActive !== false
                              ? 'bg-emerald-100 text-emerald-800 border-emerald-200'
                              : 'bg-rose-100 text-rose-800 border-rose-200'
                          }`}
                        >
                          {user.isActive !== false ? 'Active' : 'Disabled'}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-right space-x-2">
                        <button
                          onClick={() => setSelectedUser(user)}
                          className="p-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg cursor-pointer inline-flex items-center justify-center"
                          title="View Profile"
                        >
                          <Eye className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={() => handleToggleUserStatus(user)}
                          className={`p-1.5 rounded-lg cursor-pointer inline-flex items-center justify-center text-white ${
                            user.isActive !== false
                              ? 'bg-rose-500 hover:bg-rose-600'
                              : 'bg-emerald-600 hover:bg-emerald-700'
                          }`}
                          title={user.isActive !== false ? 'Disable Account' : 'Enable Account'}
                        >
                          {user.isActive !== false ? <UserX className="w-3.5 h-3.5" /> : <UserCheck className="w-3.5 h-3.5" />}
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* User Profile Modal */}
      {selectedUser && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-2xl max-w-lg w-full p-6 space-y-6 relative shadow-2xl border border-slate-200">
            <button
              onClick={() => setSelectedUser(null)}
              className="absolute top-6 right-6 text-slate-400 hover:text-slate-600 cursor-pointer p-1"
            >
              <X className="w-6 h-6" />
            </button>

            <div className="border-b border-slate-200 pb-3">
              <span className="text-xs font-extrabold text-[#8cc63f] uppercase tracking-wider block">User Profile</span>
              <h2 className="text-xl font-black text-[#11223f] tracking-tight">
                {selectedUser.firstName} {selectedUser.lastName}
              </h2>
            </div>

            <div className="space-y-4 text-xs font-semibold text-slate-700">
              <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 space-y-3">
                <div>
                  <span className="text-slate-400 font-bold uppercase block text-[10px]">Email Address</span>
                  <span className="text-sm font-extrabold text-[#11223f]">{selectedUser.email}</span>
                </div>
                <div>
                  <span className="text-slate-400 font-bold uppercase block text-[10px]">Primary Phone</span>
                  <span className="text-sm font-bold text-[#11223f]">{selectedUser.phone1 || 'Not Provided'}</span>
                </div>
                <div>
                  <span className="text-slate-400 font-bold uppercase block text-[10px]">Secondary Phone</span>
                  <span className="text-sm font-bold text-[#11223f]">{selectedUser.phone2 || 'Not Provided'}</span>
                </div>
                <div>
                  <span className="text-slate-400 font-bold uppercase block text-[10px]">Date of Birth</span>
                  <span className="text-sm font-bold text-[#11223f]">{selectedUser.dob || 'Not Provided'}</span>
                </div>
                <div>
                  <span className="text-slate-400 font-bold uppercase block text-[10px]">System Role</span>
                  <span className="text-sm font-bold text-[#11223f] capitalize">{selectedUser.role || 'user'}</span>
                </div>
              </div>

              <div className="pt-2 flex justify-between items-center">
                <span className="text-slate-500 font-bold">Account Status</span>
                <button
                  onClick={() => handleToggleUserStatus(selectedUser)}
                  className={`px-4 py-2 rounded-xl text-xs font-bold text-white cursor-pointer ${
                    selectedUser.isActive !== false ? 'bg-rose-600 hover:bg-rose-700' : 'bg-emerald-600 hover:bg-emerald-700'
                  }`}
                >
                  {selectedUser.isActive !== false ? 'Disable Account' : 'Enable Account'}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
