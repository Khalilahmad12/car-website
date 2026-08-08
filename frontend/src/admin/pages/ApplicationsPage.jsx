import React, { useState, useEffect } from 'react';
import { Search, Filter, Eye, CheckCircle2, XCircle, FileText, X, ExternalLink, Save } from 'lucide-react';

export default function ApplicationsPage({ adminToken }) {
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [selectedApp, setSelectedApp] = useState(null);
  const [adminNotesInput, setAdminNotesInput] = useState('');
  const [docModalUrl, setDocModalUrl] = useState(null);
  const [docModalTitle, setDocModalTitle] = useState('');
  const [actionLoading, setActionLoading] = useState(false);

  const fetchApplications = async () => {
    setLoading(true);
    try {
      const url = new URL('/api/admin/applications', window.location.origin);
      if (statusFilter !== 'All') url.searchParams.append('status', statusFilter);
      if (search) url.searchParams.append('search', search);

      const res = await fetch(url.toString(), {
        headers: { Authorization: `Bearer ${adminToken}` },
      });
      const data = await res.json();
      if (data.success && data.applications) {
        setApplications(data.applications);
      }
    } catch (err) {
      console.error('Error fetching applications:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchApplications();
  }, [adminToken, statusFilter]);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    fetchApplications();
  };

  const handleUpdateStatus = async (id, newStatus, notes) => {
    setActionLoading(true);
    try {
      const res = await fetch(`/api/admin/applications/${id}/status`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${adminToken}`,
        },
        body: JSON.stringify({ status: newStatus, adminNotes: notes }),
      });
      const data = await res.json();
      if (data.success) {
        fetchApplications();
        if (selectedApp && (selectedApp._id || selectedApp.id) === id) {
          setSelectedApp(data.application);
        }
      }
    } catch (err) {
      console.error('Error updating status:', err);
    } finally {
      setActionLoading(false);
    }
  };

  const openAppDetails = (app) => {
    setSelectedApp(app);
    setAdminNotesInput(app.adminNotes || '');
  };

  const statusBadges = {
    Approved: 'bg-emerald-100 text-emerald-800 border-emerald-200',
    Pending: 'bg-amber-100 text-amber-800 border-amber-200',
    'Under Review': 'bg-blue-100 text-blue-800 border-blue-200',
    Rejected: 'bg-rose-100 text-rose-800 border-rose-200',
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-black text-[#11223f] tracking-tight">Applications Management</h1>
        <p className="text-slate-500 text-sm mt-1">Review, approve, or reject customer vehicle applications</p>
      </div>

      {/* Search & Filter Bar */}
      <div className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-xs flex flex-col md:flex-row gap-4 justify-between items-center">
        <form onSubmit={handleSearchSubmit} className="relative w-full md:w-80">
          <Search className="w-4 h-4 absolute left-3.5 top-3 text-slate-400" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search name, email, ref #..."
            className="w-full bg-slate-50 border border-slate-200 focus:border-[#8cc63f] rounded-xl pl-10 pr-4 py-2 text-slate-800 text-xs font-semibold outline-none transition-colors"
          />
        </form>

        <div className="flex items-center gap-2 w-full md:w-auto">
          <Filter className="w-4 h-4 text-slate-400" />
          <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Status:</span>
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs font-bold text-[#11223f] outline-none cursor-pointer"
          >
            <option value="All">All Statuses</option>
            <option value="Pending">Pending</option>
            <option value="Under Review">Under Review</option>
            <option value="Approved">Approved</option>
            <option value="Rejected">Rejected</option>
          </select>
        </div>
      </div>

      {/* Applications Table */}
      <div className="bg-white rounded-2xl border border-slate-200/80 shadow-xs overflow-hidden">
        {loading ? (
          <div className="p-12 text-center text-slate-500 text-sm font-semibold">Loading applications...</div>
        ) : applications.length === 0 ? (
          <div className="p-12 text-center text-slate-500 text-sm font-semibold">No applications found.</div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 text-slate-500 font-bold uppercase tracking-wider border-b border-slate-200">
                <tr>
                  <th className="px-6 py-4">Ref Number</th>
                  <th className="px-6 py-4">Applicant</th>
                  <th className="px-6 py-4">Email / Phone</th>
                  <th className="px-6 py-4">Vehicle</th>
                  <th className="px-6 py-4">Status</th>
                  <th className="px-6 py-4">Date</th>
                  <th className="px-6 py-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 font-medium text-slate-700">
                {applications.map((app) => {
                  const appId = app._id || app.id;
                  return (
                    <tr key={appId} className="hover:bg-slate-50/80 transition-colors">
                      <td className="px-6 py-4 font-extrabold text-[#11223f]">{app.refNumber}</td>
                      <td className="px-6 py-4 font-bold text-[#11223f]">
                        {app.firstName} {app.lastName}
                      </td>
                      <td className="px-6 py-4 text-slate-600">
                        <div>{app.email}</div>
                        <div className="text-[11px] text-slate-400">{app.phone || 'N/A'}</div>
                      </td>
                      <td className="px-6 py-4 font-semibold text-slate-800">{app.carName || 'Selected Vehicle'}</td>
                      <td className="px-6 py-4">
                        <span
                          className={`inline-flex items-center px-2.5 py-1 rounded-full text-[11px] font-bold border ${
                            statusBadges[app.status] || 'bg-slate-100 text-slate-700 border-slate-200'
                          }`}
                        >
                          {app.status}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-slate-500">
                        {app.createdAt ? new Date(app.createdAt).toLocaleDateString() : 'N/A'}
                      </td>
                      <td className="px-6 py-4 text-right">
                        <button
                          onClick={() => openAppDetails(app)}
                          className="inline-flex items-center gap-1 px-3 py-1.5 bg-[#11223f] hover:bg-[#1a3258] text-white rounded-lg text-xs font-bold transition-colors cursor-pointer"
                        >
                          <Eye className="w-3.5 h-3.5" />
                          View Details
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

      {/* Detail Modal */}
      {selectedApp && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-2xl max-w-3xl w-full shadow-2xl border border-slate-200 p-6 md:p-8 space-y-6 relative max-h-[90vh] overflow-y-auto">
            <button
              onClick={() => setSelectedApp(null)}
              className="absolute top-6 right-6 text-slate-400 hover:text-slate-600 cursor-pointer p-1"
            >
              <X className="w-6 h-6" />
            </button>

            <div className="border-b border-slate-200 pb-4">
              <span className="text-xs font-extrabold text-[#8cc63f] uppercase tracking-wider block">
                Application Detail
              </span>
              <h2 className="text-2xl font-black text-[#11223f] tracking-tight">
                {selectedApp.firstName} {selectedApp.lastName} ({selectedApp.refNumber})
              </h2>
            </div>

            {/* Application Information Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-slate-50 p-4 rounded-xl border border-slate-200 text-xs">
              <div>
                <span className="text-slate-400 font-bold uppercase block text-[10px]">Email Address</span>
                <span className="font-extrabold text-[#11223f] text-sm">{selectedApp.email}</span>
              </div>
              <div>
                <span className="text-slate-400 font-bold uppercase block text-[10px]">Phone Number</span>
                <span className="font-extrabold text-[#11223f] text-sm">{selectedApp.phone || 'N/A'}</span>
              </div>
              <div>
                <span className="text-slate-400 font-bold uppercase block text-[10px]">Requested Vehicle</span>
                <span className="font-extrabold text-[#11223f] text-sm">{selectedApp.carName}</span>
              </div>
              <div>
                <span className="text-slate-400 font-bold uppercase block text-[10px]">Current Status</span>
                <span
                  className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-bold border mt-1 ${
                    statusBadges[selectedApp.status] || 'bg-slate-100 text-slate-700'
                  }`}
                >
                  {selectedApp.status}
                </span>
              </div>
            </div>

            {/* Document Viewer Cards */}
            <div>
              <h3 className="text-sm font-extrabold text-[#11223f] uppercase tracking-wider mb-3">
                Uploaded Identification & Financial Documents
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {[
                  { label: 'Passport Document', url: selectedApp.passportUrl },
                  { label: 'Bank Statement', url: selectedApp.bankStatementUrl },
                  { label: 'Driving Licence (Front)', url: selectedApp.dlFrontUrl },
                  { label: 'Driving Licence (Back)', url: selectedApp.dlBackUrl },
                ].map((doc, idx) => (
                  <div
                    key={idx}
                    className="p-3 bg-slate-50 border border-slate-200 rounded-xl flex items-center justify-between"
                  >
                    <div className="flex items-center gap-2.5">
                      <FileText className="w-5 h-5 text-indigo-600" />
                      <span className="text-xs font-bold text-slate-800">{doc.label}</span>
                    </div>
                    {doc.url ? (
                      <button
                        onClick={() => {
                          setDocModalUrl(doc.url);
                          setDocModalTitle(doc.label);
                        }}
                        className="text-xs font-extrabold text-[#11223f] hover:text-[#8cc63f] flex items-center gap-1 cursor-pointer"
                      >
                        <Eye className="w-3.5 h-3.5" />
                        View
                      </button>
                    ) : (
                      <span className="text-[11px] font-semibold text-slate-400">Not Uploaded</span>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Admin Notes Section */}
            <div>
              <label className="block text-xs font-extrabold text-[#11223f] uppercase tracking-wider mb-2">
                Admin Notes & Review Comments
              </label>
              <textarea
                rows={3}
                value={adminNotesInput}
                onChange={(e) => setAdminNotesInput(e.target.value)}
                placeholder="Add reviewer notes regarding this application..."
                className="w-full bg-slate-50 border border-slate-200 focus:border-[#8cc63f] rounded-xl p-3 text-xs font-semibold text-slate-800 outline-none"
              />
            </div>

            {/* Action Buttons */}
            <div className="pt-2 flex flex-wrap gap-3 justify-end border-t border-slate-200">
              <button
                onClick={() =>
                  handleUpdateStatus(selectedApp._id || selectedApp.id, selectedApp.status, adminNotesInput)
                }
                disabled={actionLoading}
                className="bg-slate-800 hover:bg-slate-900 text-white font-bold px-4 py-2 rounded-xl text-xs flex items-center gap-2 cursor-pointer"
              >
                <Save className="w-4 h-4" />
                Save Notes Only
              </button>
              <button
                onClick={() =>
                  handleUpdateStatus(selectedApp._id || selectedApp.id, 'Rejected', adminNotesInput)
                }
                disabled={actionLoading}
                className="bg-rose-600 hover:bg-rose-700 text-white font-extrabold px-4 py-2 rounded-xl text-xs flex items-center gap-2 cursor-pointer shadow-xs"
              >
                <XCircle className="w-4 h-4" />
                Reject Application
              </button>
              <button
                onClick={() =>
                  handleUpdateStatus(selectedApp._id || selectedApp.id, 'Approved', adminNotesInput)
                }
                disabled={actionLoading}
                className="bg-[#8cc63f] hover:bg-[#7ab332] text-[#11223f] font-extrabold px-5 py-2 rounded-xl text-xs flex items-center gap-2 cursor-pointer shadow-sm"
              >
                <CheckCircle2 className="w-4 h-4" />
                Approve Application
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Document View Preview Modal */}
      {docModalUrl && (
        <div className="fixed inset-0 z-60 bg-black/80 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-2xl w-full p-6 space-y-4 relative">
            <div className="flex items-center justify-between border-b pb-3">
              <h3 className="font-extrabold text-[#11223f] text-sm">{docModalTitle}</h3>
              <button
                onClick={() => setDocModalUrl(null)}
                className="text-slate-400 hover:text-slate-600 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="max-h-[70vh] overflow-auto flex justify-center bg-slate-900 rounded-xl p-2">
              <img src={docModalUrl} alt={docModalTitle} className="max-w-full max-h-[60vh] object-contain rounded-lg" />
            </div>
            <div className="text-right">
              <a
                href={docModalUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-bold text-indigo-600 hover:underline"
              >
                Open Original File <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
