import React, { useState, useEffect } from 'react';
import { Calendar, Clock, MapPin, CheckCircle, Bell, Edit3, X, Save } from 'lucide-react';

export default function PickupSchedulePage({ adminToken }) {
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedApp, setSelectedApp] = useState(null);

  const [scheduleData, setScheduleData] = useState({
    date: '',
    time: '',
    location: '',
    notes: '',
    notified: true,
  });

  const fetchApplications = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/admin/applications', {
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
  }, [adminToken]);

  const openScheduleModal = (app) => {
    setSelectedApp(app);
    const existing = app.pickupSchedule || {};
    setScheduleData({
      date: existing.date || '',
      time: existing.time || '10:00 AM',
      location: existing.location || 'Central Depot - 100 Main Road, London',
      notes: existing.notes || 'Please bring your driving licence and proof of address for handover.',
      notified: existing.notified !== false,
    });
  };

  const handleSaveSchedule = async (e) => {
    e.preventDefault();
    if (!selectedApp) return;
    const appId = selectedApp._id || selectedApp.id;

    try {
      const res = await fetch(`/api/admin/pickup-schedules/${appId}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${adminToken}`,
        },
        body: JSON.stringify(scheduleData),
      });

      const data = await res.json();
      if (data.success) {
        setSelectedApp(null);
        fetchApplications();
      }
    } catch (err) {
      console.error('Error saving pickup schedule:', err);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-black text-[#11223f] tracking-tight">Vehicle Handover & Pickup Schedules</h1>
        <p className="text-slate-500 text-sm mt-1">Assign pickup dates, handover times, branch locations, and send customer pickup notifications</p>
      </div>

      {/* Applications Table */}
      <div className="bg-white rounded-2xl border border-slate-200/80 shadow-xs overflow-hidden">
        {loading ? (
          <div className="p-12 text-center text-slate-500 text-sm font-semibold">Loading handover schedules...</div>
        ) : applications.length === 0 ? (
          <div className="p-12 text-center text-slate-500 text-sm font-semibold">No applications available for scheduling.</div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 text-slate-500 font-bold uppercase tracking-wider border-b border-slate-200">
                <tr>
                  <th className="px-6 py-4">Ref Number</th>
                  <th className="px-6 py-4">Customer</th>
                  <th className="px-6 py-4">Vehicle</th>
                  <th className="px-6 py-4">Assigned Date & Time</th>
                  <th className="px-6 py-4">Pickup Location</th>
                  <th className="px-6 py-4">User Notified</th>
                  <th className="px-6 py-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 font-medium text-slate-700">
                {applications.map((app) => {
                  const appId = app._id || app.id;
                  const sched = app.pickupSchedule || {};
                  return (
                    <tr key={appId} className="hover:bg-slate-50/80 transition-colors">
                      <td className="px-6 py-4 font-extrabold text-[#11223f]">{app.refNumber}</td>
                      <td className="px-6 py-4">
                        <div className="font-bold text-[#11223f]">
                          {app.firstName} {app.lastName}
                        </div>
                        <div className="text-[11px] text-slate-400">{app.email}</div>
                      </td>
                      <td className="px-6 py-4 font-semibold text-slate-800">{app.carName}</td>
                      <td className="px-6 py-4">
                        {sched.date ? (
                          <div className="space-y-0.5">
                            <div className="font-bold text-[#11223f] inline-flex items-center gap-1">
                              <Calendar className="w-3.5 h-3.5 text-indigo-600" />
                              {sched.date}
                            </div>
                            <div className="text-[11px] text-slate-500 inline-flex items-center gap-1 ml-2">
                              <Clock className="w-3 h-3 text-slate-400" />
                              {sched.time}
                            </div>
                          </div>
                        ) : (
                          <span className="text-amber-600 font-bold bg-amber-50 px-2 py-0.5 rounded-md border border-amber-200">
                            Unscheduled
                          </span>
                        )}
                      </td>
                      <td className="px-6 py-4 text-slate-600">
                        {sched.location ? (
                          <div className="inline-flex items-center gap-1 max-w-xs truncate">
                            <MapPin className="w-3.5 h-3.5 text-rose-500 shrink-0" />
                            <span>{sched.location}</span>
                          </div>
                        ) : (
                          'N/A'
                        )}
                      </td>
                      <td className="px-6 py-4">
                        {sched.notified ? (
                          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-emerald-100 text-emerald-800 border border-emerald-200">
                            <Bell className="w-3 h-3 text-emerald-600" /> Notified
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-slate-100 text-slate-600 border border-slate-200">
                            Pending
                          </span>
                        )}
                      </td>
                      <td className="px-6 py-4 text-right">
                        <button
                          onClick={() => openScheduleModal(app)}
                          className="inline-flex items-center gap-1 px-3 py-1.5 bg-[#8cc63f] hover:bg-[#7ab332] text-[#11223f] font-extrabold rounded-lg text-xs transition-colors cursor-pointer shadow-xs"
                        >
                          <Edit3 className="w-3.5 h-3.5" />
                          Assign Schedule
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

      {/* Schedule Modal */}
      {selectedApp && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-lg w-full p-6 md:p-8 space-y-6 relative shadow-2xl border border-slate-200">
            <button
              onClick={() => setSelectedApp(null)}
              className="absolute top-6 right-6 text-slate-400 hover:text-slate-600 cursor-pointer p-1"
            >
              <X className="w-6 h-6" />
            </button>

            <div className="border-b border-slate-200 pb-3">
              <span className="text-xs font-extrabold text-[#8cc63f] uppercase tracking-wider block">Pickup Schedule</span>
              <h2 className="text-xl font-black text-[#11223f] tracking-tight">
                {selectedApp.firstName} {selectedApp.lastName} ({selectedApp.refNumber})
              </h2>
            </div>

            <form onSubmit={handleSaveSchedule} className="space-y-4 text-xs font-semibold">
              <div>
                <label className="block text-slate-500 mb-1 font-bold">Pickup Date</label>
                <input
                  type="date"
                  required
                  value={scheduleData.date}
                  onChange={(e) => setScheduleData({ ...scheduleData, date: e.target.value })}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5 text-slate-800 outline-none font-bold"
                />
              </div>

              <div>
                <label className="block text-slate-500 mb-1 font-bold">Pickup Time</label>
                <input
                  type="text"
                  required
                  value={scheduleData.time}
                  onChange={(e) => setScheduleData({ ...scheduleData, time: e.target.value })}
                  placeholder="e.g. 10:30 AM"
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5 text-slate-800 outline-none"
                />
              </div>

              <div>
                <label className="block text-slate-500 mb-1 font-bold">Pickup Location / Branch Address</label>
                <input
                  type="text"
                  required
                  value={scheduleData.location}
                  onChange={(e) => setScheduleData({ ...scheduleData, location: e.target.value })}
                  placeholder="e.g. London Central Branch, 123 Main St"
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5 text-slate-800 outline-none"
                />
              </div>

              <div>
                <label className="block text-slate-500 mb-1 font-bold">Handover Instructions / Customer Notes</label>
                <textarea
                  rows={3}
                  value={scheduleData.notes}
                  onChange={(e) => setScheduleData({ ...scheduleData, notes: e.target.value })}
                  placeholder="Add instructions for customer vehicle collection..."
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5 text-slate-800 outline-none"
                />
              </div>

              <div className="flex items-center gap-2 pt-2">
                <input
                  type="checkbox"
                  id="notifyUserCheckbox"
                  checked={scheduleData.notified}
                  onChange={(e) => setScheduleData({ ...scheduleData, notified: e.target.checked })}
                  className="w-4 h-4 accent-[#8cc63f] cursor-pointer"
                />
                <label htmlFor="notifyUserCheckbox" className="text-slate-700 font-bold cursor-pointer">
                  Send automated notification update to customer
                </label>
              </div>

              <div className="pt-4 flex justify-end gap-3 border-t border-slate-200">
                <button
                  type="button"
                  onClick={() => setSelectedApp(null)}
                  className="px-4 py-2 bg-slate-100 text-slate-700 font-bold rounded-xl cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-[#8cc63f] text-[#11223f] font-extrabold rounded-xl cursor-pointer shadow-xs inline-flex items-center gap-1.5"
                >
                  <Save className="w-4 h-4" /> Save Schedule & Notify
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
