import React, { useState, useEffect, useMemo } from 'react';
import {
  Plus,
  Edit,
  Trash2,
  ToggleLeft,
  ToggleRight,
  X,
  Search,
  Upload,
  Image as ImageIcon,
  Tag as TagIcon,
  CheckCircle2,
  AlertCircle
} from 'lucide-react';
import { CARS_DATA } from '../../data';

const getCachedOrMockCars = () => {
  try {
    const cached = localStorage.getItem('cached_cars_data');
    if (cached) {
      const parsed = JSON.parse(cached);
      if (Array.isArray(parsed) && parsed.length > 0) {
        return parsed;
      }
    }
  } catch (e) {}
  return CARS_DATA || [];
};

export default function CarsPage({ adminToken }) {
  const [cars, setCars] = useState(getCachedOrMockCars);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [modalOpen, setModalOpen] = useState(false);
  const [editingCar, setEditingCar] = useState(null);
  const [uploadingImage, setUploadingImage] = useState(false);
  const [uploadingGallery, setUploadingGallery] = useState(false);
  const [statusMessage, setStatusMessage] = useState(null);

  const [formData, setFormData] = useState({
    make: '',
    model: '',
    subtitle: '',
    type: 'Sedan',
    price: 250,
    transmission: 'Automatic',
    fuel: 'Petrol',
    seats: 5,
    emissions: '124 g/km',
    year: 2022,
    image: '',
    images: [],
    tags: ['FREE DELIVERY AVAILABLE'],
    isAvailable: true,
  });

  const [tagInput, setTagInput] = useState('');
  const [galleryUrlInput, setGalleryUrlInput] = useState('');

  const fetchCars = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/cars');
      if (!res.ok) {
        throw new Error(`Server status ${res.status}`);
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
        } catch (e) {}
      } else {
        setCars(getCachedOrMockCars());
      }
    } catch (err) {
      console.warn('Backend unavailable, using fallback car data:', err);
      setCars(getCachedOrMockCars());
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCars();
  }, [adminToken]);

  const filteredCars = useMemo(() => {
    if (!searchTerm.trim()) return cars;
    const term = searchTerm.toLowerCase();
    return cars.filter(
      (c) =>
        (c.make && c.make.toLowerCase().includes(term)) ||
        (c.model && c.model.toLowerCase().includes(term)) ||
        (c.subtitle && c.subtitle.toLowerCase().includes(term)) ||
        (c.type && c.type.toLowerCase().includes(term))
    );
  }, [cars, searchTerm]);

  const handleOpenAdd = () => {
    setEditingCar(null);
    setFormData({
      make: '',
      model: '',
      subtitle: '2.0 Automatic with premium pack',
      type: 'Sedan',
      price: 250,
      transmission: 'Automatic',
      fuel: 'Petrol',
      seats: 5,
      emissions: '124 g/km',
      year: 2022,
      image: 'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&q=80&w=800',
      images: [
        'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&q=80&w=800',
        'https://images.unsplash.com/photo-1617531653332-bd46c24f2068?auto=format&fit=crop&q=80&w=800'
      ],
      tags: ['FREE DELIVERY AVAILABLE', '3 MONTHS INCLUSIVE WARRANTY'],
      isAvailable: true,
    });
    setTagInput('');
    setGalleryUrlInput('');
    setModalOpen(true);
  };

  const handleOpenEdit = (car) => {
    setEditingCar(car);
    setFormData({
      make: car.make || '',
      model: car.model || '',
      subtitle: car.subtitle || '',
      type: car.type || 'Sedan',
      price: car.price || 0,
      transmission: car.transmission || 'Automatic',
      fuel: car.fuel || 'Petrol',
      seats: car.seats || 5,
      emissions: car.emissions || '124 g/km',
      year: car.year || 2020,
      image: car.image || '',
      images: Array.isArray(car.images) && car.images.length > 0 ? car.images : car.image ? [car.image] : [],
      tags: Array.isArray(car.tags) ? car.tags : ['FREE DELIVERY AVAILABLE'],
      isAvailable: car.isAvailable !== false,
    });
    setTagInput('');
    setGalleryUrlInput('');
    setModalOpen(true);
  };

  // Upload main image file
  const handleMainFileUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setUploadingImage(true);
    try {
      const reader = new FileReader();
      reader.onloadend = async () => {
        const base64 = reader.result;
        const res = await fetch('/api/cars/upload', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${adminToken}`,
          },
          body: JSON.stringify({ imageBase64: base64, filename: file.name }),
        });
        const data = await res.json();
        if (data.success && data.url) {
          setFormData((prev) => ({
            ...prev,
            image: data.url,
            images: prev.images.length === 0 ? [data.url] : prev.images,
          }));
          setStatusMessage({ type: 'success', text: 'Main image uploaded successfully' });
        } else {
          setStatusMessage({ type: 'error', text: data.message || 'Image upload failed' });
        }
        setUploadingImage(false);
      };
      reader.readAsDataURL(file);
    } catch (err) {
      console.error('File upload error:', err);
      setStatusMessage({ type: 'error', text: 'Failed to upload image file' });
      setUploadingImage(false);
    }
  };

  // Upload gallery image file
  const handleGalleryFileUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setUploadingGallery(true);
    try {
      const reader = new FileReader();
      reader.onloadend = async () => {
        const base64 = reader.result;
        const res = await fetch('/api/cars/upload', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${adminToken}`,
          },
          body: JSON.stringify({ imageBase64: base64, filename: file.name }),
        });
        const data = await res.json();
        if (data.success && data.url) {
          setFormData((prev) => ({
            ...prev,
            images: [...prev.images, data.url],
          }));
          setStatusMessage({ type: 'success', text: 'Gallery image uploaded' });
        } else {
          setStatusMessage({ type: 'error', text: data.message || 'Upload failed' });
        }
        setUploadingGallery(false);
      };
      reader.readAsDataURL(file);
    } catch (err) {
      console.error('Gallery file upload error:', err);
      setStatusMessage({ type: 'error', text: 'Failed to upload gallery image' });
      setUploadingGallery(false);
    }
  };

  const handleAddGalleryUrl = () => {
    if (!galleryUrlInput.trim()) return;
    setFormData((prev) => ({
      ...prev,
      images: [...prev.images, galleryUrlInput.trim()],
    }));
    setGalleryUrlInput('');
  };

  const handleRemoveGalleryImage = (index) => {
    setFormData((prev) => ({
      ...prev,
      images: prev.images.filter((_, i) => i !== index),
    }));
  };

  const handleAddTag = () => {
    if (!tagInput.trim()) return;
    setFormData((prev) => ({
      ...prev,
      tags: [...prev.tags, tagInput.trim().toUpperCase()],
    }));
    setTagInput('');
  };

  const handleRemoveTag = (index) => {
    setFormData((prev) => ({
      ...prev,
      tags: prev.tags.filter((_, i) => i !== index),
    }));
  };

  const handleSave = async (e) => {
    e.preventDefault();
    try {
      const carId = editingCar ? (editingCar.id || editingCar._id || editingCar.customId) : null;
      const url = carId ? `/api/cars/${carId}` : '/api/cars';
      const method = carId ? 'PUT' : 'POST';

      const payload = {
        ...formData,
        price: Number(formData.price),
        seats: Number(formData.seats),
        year: Number(formData.year),
      };

      const res = await fetch(url, {
        method,
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${adminToken}`,
        },
        body: JSON.stringify(payload),
      });

      const data = await res.json();
      if (data.success) {
        setModalOpen(false);
        fetchCars();
        setStatusMessage({
          type: 'success',
          text: editingCar ? 'Car details updated successfully in database!' : 'New car added to database!',
        });
      } else {
        setStatusMessage({ type: 'error', text: data.message || 'Failed to save car' });
      }
    } catch (err) {
      console.error('Error saving car:', err);
      setStatusMessage({ type: 'error', text: 'Network or server error while saving car.' });
    }
  };

  const handleDelete = async (car) => {
    const carId = car.id || car._id || car.customId;
    if (!window.confirm(`Are you sure you want to permanently delete "${car.make} ${car.model}" from the database?`)) return;

    try {
      const res = await fetch(`/api/cars/${carId}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${adminToken}` },
      });
      const data = await res.json();
      if (data.success) {
        fetchCars();
        setStatusMessage({ type: 'success', text: 'Vehicle deleted permanently from MongoDB.' });
      } else {
        setStatusMessage({ type: 'error', text: data.message || 'Failed to delete vehicle.' });
      }
    } catch (err) {
      console.error('Error deleting car:', err);
      setStatusMessage({ type: 'error', text: 'Error connecting to server to delete car.' });
    }
  };

  const handleToggleAvailability = async (car) => {
    const carId = car.id || car._id || car.customId;
    const newStatus = car.isAvailable === false ? true : false;
    try {
      const res = await fetch(`/api/cars/${carId}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${adminToken}`,
        },
        body: JSON.stringify({ isAvailable: newStatus }),
      });
      const data = await res.json();
      if (data.success) {
        fetchCars();
      }
    } catch (err) {
      console.error('Error toggling availability:', err);
    }
  };

  return (
    <div className="space-y-6">
      {/* Toast Notification */}
      {statusMessage && (
        <div
          className={`p-4 rounded-xl flex items-center justify-between shadow-md transition-all text-sm font-semibold ${
            statusMessage.type === 'success' ? 'bg-emerald-50 text-emerald-800 border border-emerald-200' : 'bg-rose-50 text-rose-800 border border-rose-200'
          }`}
        >
          <div className="flex items-center gap-2">
            {statusMessage.type === 'success' ? (
              <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
            ) : (
              <AlertCircle className="w-5 h-5 text-rose-600 shrink-0" />
            )}
            <span>{statusMessage.text}</span>
          </div>
          <button onClick={() => setStatusMessage(null)} className="text-slate-400 hover:text-slate-600 cursor-pointer">
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* Header & Controls */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-[#11223f] tracking-tight">Car Management System</h1>
          <p className="text-slate-500 text-sm mt-1">
            Database-backed car listings ({cars.length} total vehicles)
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
          {/* Search bar */}
          <div className="relative flex-1 sm:w-64">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              placeholder="Search make, model, type..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-9 pr-4 py-2 bg-white border border-slate-200 rounded-xl text-xs font-medium outline-none focus:border-[#8cc63f] transition-all shadow-xs"
            />
            {searchTerm && (
              <button
                onClick={() => setSearchTerm('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          <button
            onClick={handleOpenAdd}
            className="bg-[#8cc63f] hover:bg-[#7ab332] text-[#11223f] font-extrabold px-4 py-2.5 rounded-xl text-xs flex items-center justify-center gap-2 shadow-xs cursor-pointer transition-all shrink-0"
          >
            <Plus className="w-4 h-4" />
            Add New Car
          </button>
        </div>
      </div>

      {/* Inventory Table */}
      <div className="bg-white rounded-2xl border border-slate-200/80 shadow-xs overflow-hidden">
        {loading ? (
          <div className="p-12 text-center text-slate-500 text-sm font-semibold">
            Loading vehicle inventory from MongoDB database...
          </div>
        ) : filteredCars.length === 0 ? (
          <div className="p-12 text-center text-slate-500 text-sm font-semibold">
            {searchTerm ? `No cars match search "${searchTerm}"` : 'No cars in database.'}
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 text-slate-500 font-bold uppercase tracking-wider border-b border-slate-200">
                <tr>
                  <th className="px-6 py-4">Vehicle</th>
                  <th className="px-6 py-4">Category</th>
                  <th className="px-6 py-4">Specifications</th>
                  <th className="px-6 py-4">Price Rate</th>
                  <th className="px-6 py-4">Availability</th>
                  <th className="px-6 py-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 font-medium text-slate-700">
                {filteredCars.map((car) => {
                  const carId = car.id || car._id || car.customId;
                  return (
                    <tr key={carId} className="hover:bg-slate-50/80 transition-colors">
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <img
                            src={car.image || 'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&q=80&w=200'}
                            alt={`${car.make} ${car.model}`}
                            className="w-14 h-10 object-cover rounded-lg border border-slate-200 bg-slate-100 shrink-0"
                          />
                          <div>
                            <div className="font-extrabold text-[#11223f] text-sm">
                              {car.make} {car.model}
                            </div>
                            <div className="text-[11px] text-slate-400">
                              {car.subtitle || `${car.year || 2020}`}
                            </div>
                            {car.tags && car.tags.length > 0 && (
                              <div className="flex flex-wrap gap-1 mt-1">
                                {car.tags.slice(0, 2).map((tag, idx) => (
                                  <span
                                    key={idx}
                                    className="px-1.5 py-0.5 bg-emerald-50 text-emerald-700 text-[9px] font-bold rounded"
                                  >
                                    {tag}
                                  </span>
                                ))}
                              </div>
                            )}
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4 font-semibold text-slate-700">{car.type || 'Sedan'}</td>
                      <td className="px-6 py-4 text-slate-500 leading-relaxed">
                        <div>{car.transmission} • {car.fuel}</div>
                        <div className="text-[11px] text-slate-400">{car.seats} Seats • {car.emissions}</div>
                      </td>
                      <td className="px-6 py-4 font-black text-[#11223f] text-sm">
                        £{car.price} <span className="text-[10px] text-slate-400 font-normal">/ week</span>
                      </td>
                      <td className="px-6 py-4">
                        <button
                          onClick={() => handleToggleAvailability(car)}
                          className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-bold border cursor-pointer transition-colors ${
                            car.isAvailable !== false
                              ? 'bg-emerald-100 text-emerald-800 border-emerald-200'
                              : 'bg-slate-100 text-slate-600 border-slate-300'
                          }`}
                        >
                          {car.isAvailable !== false ? (
                            <>
                              <ToggleRight className="w-4 h-4 text-emerald-600" /> Available
                            </>
                          ) : (
                            <>
                              <ToggleLeft className="w-4 h-4 text-slate-400" /> Out of Stock
                            </>
                          )}
                        </button>
                      </td>
                      <td className="px-6 py-4 text-right space-x-2">
                        <button
                          onClick={() => handleOpenEdit(car)}
                          className="p-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg transition-colors cursor-pointer inline-flex items-center justify-center"
                          title="Edit Car"
                        >
                          <Edit className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={() => handleDelete(car)}
                          className="p-2 bg-rose-50 hover:bg-rose-100 text-rose-600 rounded-lg transition-colors cursor-pointer inline-flex items-center justify-center"
                          title="Delete Car"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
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

      {/* Add / Edit Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-2xl max-w-3xl w-full p-6 md:p-8 space-y-6 relative shadow-2xl border border-slate-200 max-h-[92vh] overflow-y-auto">
            <button
              onClick={() => setModalOpen(false)}
              className="absolute top-6 right-6 text-slate-400 hover:text-slate-600 cursor-pointer p-1"
            >
              <X className="w-6 h-6" />
            </button>

            <div className="border-b border-slate-200 pb-3">
              <h2 className="text-xl font-black text-[#11223f] tracking-tight">
                {editingCar ? `Edit Car: ${editingCar.make} ${editingCar.model}` : 'Add New Car to Database'}
              </h2>
              <p className="text-slate-400 text-xs mt-1">
                Fill in specification details and images. Changes will save permanently in MongoDB.
              </p>
            </div>

            <form onSubmit={handleSave} className="space-y-5 text-xs font-semibold">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-slate-600 mb-1 font-bold">Make / Brand *</label>
                  <input
                    type="text"
                    required
                    value={formData.make}
                    onChange={(e) => setFormData({ ...formData, make: e.target.value })}
                    placeholder="e.g. Mercedes Benz"
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5 text-slate-800 outline-none focus:border-[#8cc63f]"
                  />
                </div>
                <div>
                  <label className="block text-slate-600 mb-1 font-bold">Model Name *</label>
                  <input
                    type="text"
                    required
                    value={formData.model}
                    onChange={(e) => setFormData({ ...formData, model: e.target.value })}
                    placeholder="e.g. CLA"
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5 text-slate-800 outline-none focus:border-[#8cc63f]"
                  />
                </div>
                <div>
                  <label className="block text-slate-600 mb-1 font-bold">Weekly Price (£) *</label>
                  <input
                    type="number"
                    required
                    value={formData.price}
                    onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                    placeholder="250"
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5 text-slate-800 outline-none focus:border-[#8cc63f]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-slate-600 mb-1 font-bold">Subtitle / Trim Description</label>
                <input
                  type="text"
                  value={formData.subtitle}
                  onChange={(e) => setFormData({ ...formData, subtitle: e.target.value })}
                  placeholder="e.g. 1.6 CLA180 AMG Line Edition 4dr"
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5 text-slate-800 outline-none focus:border-[#8cc63f]"
                />
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                <div>
                  <label className="block text-slate-600 mb-1 font-bold">Body Type</label>
                  <select
                    value={formData.type}
                    onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5 text-slate-800 outline-none focus:border-[#8cc63f]"
                  >
                    <option value="Sedan">Sedan</option>
                    <option value="Hatchback">Hatchback</option>
                    <option value="SUV">SUV</option>
                    <option value="MPV">MPV</option>
                    <option value="Estate">Estate</option>
                    <option value="Coupe">Coupe</option>
                  </select>
                </div>
                <div>
                  <label className="block text-slate-600 mb-1 font-bold">Transmission</label>
                  <select
                    value={formData.transmission}
                    onChange={(e) => setFormData({ ...formData, transmission: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5 text-slate-800 outline-none focus:border-[#8cc63f]"
                  >
                    <option value="Automatic">Automatic</option>
                    <option value="Manual">Manual</option>
                  </select>
                </div>
                <div>
                  <label className="block text-slate-600 mb-1 font-bold">Fuel Type</label>
                  <select
                    value={formData.fuel}
                    onChange={(e) => setFormData({ ...formData, fuel: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5 text-slate-800 outline-none focus:border-[#8cc63f]"
                  >
                    <option value="Petrol">Petrol</option>
                    <option value="Diesel">Diesel</option>
                    <option value="Hybrid">Hybrid</option>
                    <option value="Electric">Electric</option>
                  </select>
                </div>
                <div>
                  <label className="block text-slate-600 mb-1 font-bold">Seats</label>
                  <input
                    type="number"
                    value={formData.seats}
                    onChange={(e) => setFormData({ ...formData, seats: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5 text-slate-800 outline-none focus:border-[#8cc63f]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-slate-600 mb-1 font-bold">Model Year</label>
                  <input
                    type="number"
                    value={formData.year}
                    onChange={(e) => setFormData({ ...formData, year: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5 text-slate-800 outline-none focus:border-[#8cc63f]"
                  />
                </div>
                <div>
                  <label className="block text-slate-600 mb-1 font-bold">Emissions</label>
                  <input
                    type="text"
                    value={formData.emissions}
                    onChange={(e) => setFormData({ ...formData, emissions: e.target.value })}
                    placeholder="e.g. 124 g/km"
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5 text-slate-800 outline-none focus:border-[#8cc63f]"
                  />
                </div>
              </div>

              {/* Main Image Section */}
              <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 space-y-3">
                <div className="flex items-center justify-between">
                  <label className="text-slate-700 font-bold flex items-center gap-1.5">
                    <ImageIcon className="w-4 h-4 text-[#8cc63f]" />
                    Main Cover Image
                  </label>
                  <label className="text-[11px] font-bold text-emerald-700 hover:text-emerald-800 cursor-pointer flex items-center gap-1 bg-emerald-100 hover:bg-emerald-200 px-3 py-1 rounded-lg transition-colors">
                    <Upload className="w-3.5 h-3.5" />
                    {uploadingImage ? 'Uploading...' : 'Upload Image File'}
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleMainFileUpload}
                      className="hidden"
                      disabled={uploadingImage}
                    />
                  </label>
                </div>

                <input
                  type="text"
                  value={formData.image}
                  onChange={(e) => setFormData({ ...formData, image: e.target.value })}
                  placeholder="https://images.unsplash.com/..."
                  className="w-full bg-white border border-slate-200 rounded-xl p-2.5 text-slate-800 outline-none"
                />

                {formData.image && (
                  <div className="relative w-32 h-20 rounded-lg overflow-hidden border border-slate-200 bg-white">
                    <img src={formData.image} alt="Main preview" className="w-full h-full object-cover" />
                  </div>
                )}
              </div>

              {/* Gallery Images Section */}
              <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 space-y-3">
                <div className="flex items-center justify-between">
                  <label className="text-slate-700 font-bold flex items-center gap-1.5">
                    <ImageIcon className="w-4 h-4 text-[#11223f]" />
                    Gallery Images ({formData.images.length})
                  </label>
                  <label className="text-[11px] font-bold text-slate-700 hover:text-slate-900 cursor-pointer flex items-center gap-1 bg-slate-200 hover:bg-slate-300 px-3 py-1 rounded-lg transition-colors">
                    <Upload className="w-3.5 h-3.5" />
                    {uploadingGallery ? 'Uploading...' : 'Upload Gallery Image'}
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleGalleryFileUpload}
                      className="hidden"
                      disabled={uploadingGallery}
                    />
                  </label>
                </div>

                <div className="flex items-center gap-2">
                  <input
                    type="text"
                    value={galleryUrlInput}
                    onChange={(e) => setGalleryUrlInput(e.target.value)}
                    placeholder="Paste gallery image URL..."
                    className="flex-1 bg-white border border-slate-200 rounded-xl p-2 text-slate-800 outline-none"
                  />
                  <button
                    type="button"
                    onClick={handleAddGalleryUrl}
                    className="px-3 py-2 bg-slate-800 hover:bg-slate-900 text-white font-bold rounded-xl text-xs cursor-pointer"
                  >
                    Add URL
                  </button>
                </div>

                {formData.images.length > 0 && (
                  <div className="grid grid-cols-4 sm:grid-cols-6 gap-2 pt-2">
                    {formData.images.map((imgUrl, idx) => (
                      <div key={idx} className="relative group rounded-lg overflow-hidden border border-slate-200 bg-white aspect-video">
                        <img src={imgUrl} alt={`Gallery ${idx}`} className="w-full h-full object-cover" />
                        <button
                          type="button"
                          onClick={() => handleRemoveGalleryImage(idx)}
                          className="absolute top-1 right-1 bg-rose-600 text-white p-1 rounded-full opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer"
                          title="Remove image"
                        >
                          <X className="w-3 h-3" />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Tags Section */}
              <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 space-y-3">
                <label className="text-slate-700 font-bold flex items-center gap-1.5">
                  <TagIcon className="w-4 h-4 text-[#8cc63f]" />
                  Tags & Badges
                </label>

                <div className="flex items-center gap-2">
                  <input
                    type="text"
                    value={tagInput}
                    onChange={(e) => setTagInput(e.target.value)}
                    placeholder="e.g. FREE DELIVERY AVAILABLE"
                    className="flex-1 bg-white border border-slate-200 rounded-xl p-2 text-slate-800 outline-none"
                  />
                  <button
                    type="button"
                    onClick={handleAddTag}
                    className="px-3 py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-xl text-xs cursor-pointer"
                  >
                    Add Tag
                  </button>
                </div>

                <div className="flex flex-wrap gap-1.5 pt-1">
                  {formData.tags.map((tag, idx) => (
                    <span
                      key={idx}
                      className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-emerald-100 text-emerald-900 font-bold rounded-lg text-[11px]"
                    >
                      {tag}
                      <button
                        type="button"
                        onClick={() => handleRemoveTag(idx)}
                        className="text-emerald-700 hover:text-rose-600 cursor-pointer"
                      >
                        <X className="w-3 h-3" />
                      </button>
                    </span>
                  ))}
                </div>
              </div>

              {/* Availability Toggle */}
              <div className="flex items-center gap-3 bg-slate-50 p-3.5 rounded-xl border border-slate-200">
                <input
                  type="checkbox"
                  id="isAvailableCheck"
                  checked={formData.isAvailable}
                  onChange={(e) => setFormData({ ...formData, isAvailable: e.target.checked })}
                  className="w-4 h-4 accent-[#8cc63f] rounded cursor-pointer"
                />
                <label htmlFor="isAvailableCheck" className="text-slate-800 font-bold cursor-pointer">
                  Available for rent / lease listing
                </label>
              </div>

              {/* Footer Actions */}
              <div className="pt-4 flex justify-end gap-3 border-t border-slate-200">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="px-5 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold rounded-xl text-xs cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-6 py-2.5 bg-[#8cc63f] hover:bg-[#7ab332] text-[#11223f] font-black rounded-xl text-xs cursor-pointer shadow-md transition-all"
                >
                  {editingCar ? 'Save Database Changes' : 'Create Car in Database'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
