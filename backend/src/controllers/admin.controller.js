import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import bcrypt from 'bcryptjs';
import User from '../models/User.js';
import Application from '../models/Application.js';
import Car from '../models/Car.js';
import Payment from '../models/Payment.js';
import { getMongoStatus } from '../config/db.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Paths to fallback JSON data files
const USERS_FILE = path.resolve(__dirname, '../../.users_data.json');
const APPS_FILE = path.resolve(__dirname, '../../.applications_data.json');
const CARS_FILE = path.resolve(__dirname, '../../.cars_data.json');
const PAYMENTS_FILE = path.resolve(__dirname, '../../.payments_data.json');

// Helper for loading JSON file data
const loadJsonData = (filePath, defaultVal = []) => {
  try {
    if (fs.existsSync(filePath)) {
      return JSON.parse(fs.readFileSync(filePath, 'utf-8'));
    }
  } catch (err) {
    console.error(`Error loading JSON file ${filePath}:`, err.message);
  }
  return defaultVal;
};

// Helper for saving JSON file data
const saveJsonData = (filePath, data) => {
  try {
    fs.writeFileSync(filePath, JSON.stringify(data, null, 2), 'utf-8');
  } catch (err) {
    console.error(`Error saving JSON file ${filePath}:`, err.message);
  }
};

// Default initial seed data for Cars if empty
const INITIAL_CARS = [
  {
    id: 'car-cla',
    make: 'Mercedes Benz',
    model: 'CLA',
    type: 'Sedan',
    price: 268,
    transmission: 'Automatic',
    fuel: 'Petrol',
    seats: 5,
    emissions: '124 g/km',
    image: 'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&q=80&w=800',
    images: [
      'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1617531653332-bd46c24f2068?auto=format&fit=crop&q=80&w=800',
    ],
    tags: ['FREE DELIVERY AVAILABLE', '3 MONTHS INCLUSIVE WARRANTY'],
    year: 2016,
    subtitle: '1.6 CLA180 AMG Line Edition 4dr',
    isAvailable: true,
    createdAt: new Date().toISOString(),
  },
  {
    id: 'car-1',
    make: 'JAGUAR',
    model: 'E PACE',
    type: 'MPV',
    price: 32,
    transmission: 'Automatic',
    fuel: 'Petrol',
    seats: 5,
    emissions: '147 g/km',
    image: 'https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&q=80&w=800',
    images: [
      'https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&q=80&w=800',
    ],
    tags: ['FREE DELIVERY AVAILABLE', '3 MONTHS INCLUSIVE WARRANTY'],
    year: 2018,
    subtitle: '2.0 auto with premium pack',
    isAvailable: true,
    createdAt: new Date().toISOString(),
  }
];

// Initial seed applications if empty
const INITIAL_APPS = [
  {
    id: 'app-1',
    refNumber: 'R2B-984210',
    firstName: 'Simon',
    lastName: 'Burns',
    email: 'kheelomahi1234@gmail.com',
    phone: '03466273523',
    carId: 'car-cla',
    carName: 'Mercedes Benz CLA',
    passportUrl: 'https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&q=80&w=800',
    bankStatementUrl: 'https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&q=80&w=800',
    dlFrontUrl: 'https://images.unsplash.com/photo-1589829545856-d10d557cf95f?auto=format&fit=crop&q=80&w=800',
    dlBackUrl: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=800',
    status: 'Approved',
    adminNotes: 'All uploaded documents verified and valid.',
    pickupSchedule: {
      date: '2026-08-01',
      time: '10:00 AM',
      location: 'Central Branch - 123 Main Street',
      notes: 'Customer notified via portal.',
      notified: true,
    },
    createdAt: new Date(Date.now() - 86400000 * 2).toISOString(),
  },
  {
    id: 'app-2',
    refNumber: 'R2B-741982',
    firstName: 'Alice',
    lastName: 'Smith',
    email: 'alice.smith@example.com',
    phone: '07700900123',
    carId: 'car-1',
    carName: 'Jaguar E Pace',
    passportUrl: 'https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&q=80&w=800',
    bankStatementUrl: 'https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&q=80&w=800',
    dlFrontUrl: 'https://images.unsplash.com/photo-1589829545856-d10d557cf95f?auto=format&fit=crop&q=80&w=800',
    dlBackUrl: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=800',
    status: 'Pending',
    adminNotes: 'Awaiting bank statement confirmation.',
    pickupSchedule: { date: '', time: '', location: '', notes: '', notified: false },
    createdAt: new Date(Date.now() - 86400000).toISOString(),
  }
];

// Initial seed payments if empty
const INITIAL_PAYMENTS = [
  {
    id: 'pay-1',
    transactionRef: 'TXN-984210',
    userEmail: 'kheelomahi1234@gmail.com',
    userName: 'Simon Burns',
    amount: 268,
    paymentType: 'First Month Rental Deposit',
    status: 'Verified',
    paymentMethod: 'Bank Transfer',
    notes: 'Payment verified by admin.',
    createdAt: new Date().toISOString(),
  }
];

// In-memory persistent caches
let fallbackApps = loadJsonData(APPS_FILE, INITIAL_APPS);
if (fallbackApps.length === 0) {
  fallbackApps = INITIAL_APPS;
  saveJsonData(APPS_FILE, fallbackApps);
}

let fallbackCars = loadJsonData(CARS_FILE, INITIAL_CARS);
if (fallbackCars.length === 0) {
  fallbackCars = INITIAL_CARS;
  saveJsonData(CARS_FILE, fallbackCars);
}

let fallbackPayments = loadJsonData(PAYMENTS_FILE, INITIAL_PAYMENTS);
if (fallbackPayments.length === 0) {
  fallbackPayments = INITIAL_PAYMENTS;
  saveJsonData(PAYMENTS_FILE, fallbackPayments);
}

// 1. Dashboard Stats (Summary Cards Only: Total Apps, Pending, Approved, Rejected, Payments Received, Pickup Scheduled)
export const getDashboardStats = async (req, res, next) => {
  try {
    const isMongo = getMongoStatus();
    let totalApps = 0;
    let pendingApps = 0;
    let approvedApps = 0;
    let rejectedApps = 0;
    let totalPayments = 0;
    let pickupScheduled = 0;

    if (isMongo) {
      totalApps = await Application.countDocuments();
      pendingApps = await Application.countDocuments({ status: { $in: ['Pending', 'Under Review'] } });
      approvedApps = await Application.countDocuments({ status: 'Approved' });
      rejectedApps = await Application.countDocuments({ status: 'Rejected' });
      totalPayments = await Payment.countDocuments({ status: 'Verified' });
      pickupScheduled = await Application.countDocuments({ 'pickupSchedule.date': { $ne: '' } });
    } else {
      totalApps = fallbackApps.length;
      pendingApps = fallbackApps.filter(a => a.status === 'Pending' || a.status === 'Under Review').length;
      approvedApps = fallbackApps.filter(a => a.status === 'Approved').length;
      rejectedApps = fallbackApps.filter(a => a.status === 'Rejected').length;
      totalPayments = fallbackPayments.filter(p => p.status === 'Verified').length;
      pickupScheduled = fallbackApps.filter(a => a.pickupSchedule && a.pickupSchedule.date).length;
    }

    return res.status(200).json({
      success: true,
      stats: {
        totalApplications: totalApps,
        pendingApplications: pendingApps,
        approvedApplications: approvedApps,
        rejectedApplications: rejectedApps,
        paymentsReceived: totalPayments,
        pickupScheduled: pickupScheduled,
      },
    });
  } catch (error) {
    next(error);
  }
};

// 2. Applications Module
export const getApplications = async (req, res, next) => {
  try {
    const { status, search } = req.query;
    const isMongo = getMongoStatus();

    if (isMongo) {
      let query = {};
      if (status && status !== 'All') {
        query.status = status;
      }
      if (search) {
        const regex = new RegExp(search, 'i');
        query.$or = [
          { firstName: regex },
          { lastName: regex },
          { email: regex },
          { refNumber: regex },
        ];
      }
      const apps = await Application.find(query).sort({ createdAt: -1 });
      return res.status(200).json({ success: true, applications: apps });
    } else {
      let apps = [...fallbackApps];
      if (status && status !== 'All') {
        apps = apps.filter(a => a.status.toLowerCase() === status.toLowerCase());
      }
      if (search) {
        const q = search.toLowerCase();
        apps = apps.filter(
          a =>
            (a.firstName && a.firstName.toLowerCase().includes(q)) ||
            (a.lastName && a.lastName.toLowerCase().includes(q)) ||
            (a.email && a.email.toLowerCase().includes(q)) ||
            (a.refNumber && a.refNumber.toLowerCase().includes(q))
        );
      }
      return res.status(200).json({ success: true, applications: apps });
    }
  } catch (error) {
    next(error);
  }
};

export const updateApplicationStatus = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { status, adminNotes } = req.body;
    const isMongo = getMongoStatus();

    if (isMongo) {
      const app = await Application.findById(id);
      if (!app) {
        return res.status(404).json({ success: false, message: 'Application not found' });
      }
      if (status) app.status = status;
      if (adminNotes !== undefined) app.adminNotes = adminNotes;
      await app.save();
      return res.status(200).json({ success: true, message: 'Application updated', application: app });
    } else {
      const idx = fallbackApps.findIndex(a => (a._id ? a._id.toString() : a.id) === id);
      if (idx === -1) {
        return res.status(404).json({ success: false, message: 'Application not found' });
      }
      if (status) fallbackApps[idx].status = status;
      if (adminNotes !== undefined) fallbackApps[idx].adminNotes = adminNotes;
      saveJsonData(APPS_FILE, fallbackApps);
      return res.status(200).json({ success: true, message: 'Application updated', application: fallbackApps[idx] });
    }
  } catch (error) {
    next(error);
  }
};

import {
  getAllCars as getCars,
  createCar,
  updateCar,
  deleteCar,
} from './cars.controller.js';

export { getCars, createCar, updateCar, deleteCar };

export const toggleCarAvailability = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { isAvailable } = req.body;
    return updateCar(
      { ...req, body: { isAvailable } },
      res,
      next
    );
  } catch (error) {
    next(error);
  }
};


// 4. Users Module
export const getUsers = async (req, res, next) => {
  try {
    const { search } = req.query;
    const isMongo = getMongoStatus();

    if (isMongo) {
      let query = {};
      if (search) {
        const regex = new RegExp(search, 'i');
        query.$or = [{ firstName: regex }, { lastName: regex }, { email: regex }];
      }
      const users = await User.find(query).select('-password').sort({ createdAt: -1 });
      return res.status(200).json({ success: true, users });
    } else {
      let users = loadJsonData(USERS_FILE, []);
      if (search) {
        const q = search.toLowerCase();
        users = users.filter(
          u =>
            (u.firstName && u.firstName.toLowerCase().includes(q)) ||
            (u.lastName && u.lastName.toLowerCase().includes(q)) ||
            (u.email && u.email.toLowerCase().includes(q))
        );
      }
      const sanitizedUsers = users.map(u => {
        const { password, ...rest } = u;
        return rest;
      });
      return res.status(200).json({ success: true, users: sanitizedUsers });
    }
  } catch (error) {
    next(error);
  }
};

export const toggleUserStatus = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { isActive } = req.body;
    const isMongo = getMongoStatus();

    if (isMongo) {
      const user = await User.findById(id);
      if (!user) return res.status(404).json({ success: false, message: 'User not found' });
      user.isActive = typeof isActive === 'boolean' ? isActive : !user.isActive;
      await user.save();
      return res.status(200).json({ success: true, message: 'User status updated', user });
    } else {
      let users = loadJsonData(USERS_FILE, []);
      const idx = users.findIndex(u => (u._id ? u._id.toString() : u.id) === id);
      if (idx === -1) return res.status(404).json({ success: false, message: 'User not found' });
      users[idx].isActive = typeof isActive === 'boolean' ? isActive : !users[idx].isActive;
      saveJsonData(USERS_FILE, users);
      const { password, ...rest } = users[idx];
      return res.status(200).json({ success: true, message: 'User status updated', user: rest });
    }
  } catch (error) {
    next(error);
  }
};

// 5. Payments Module
export const getPayments = async (req, res, next) => {
  try {
    const { search, status } = req.query;
    const isMongo = getMongoStatus();

    if (isMongo) {
      let query = {};
      if (status && status !== 'All') query.status = status;
      if (search) {
        const regex = new RegExp(search, 'i');
        query.$or = [{ transactionRef: regex }, { userEmail: regex }, { userName: regex }];
      }
      const payments = await Payment.find(query).sort({ createdAt: -1 });
      return res.status(200).json({ success: true, payments });
    } else {
      let payments = [...fallbackPayments];
      if (status && status !== 'All') {
        payments = payments.filter(p => p.status.toLowerCase() === status.toLowerCase());
      }
      if (search) {
        const q = search.toLowerCase();
        payments = payments.filter(
          p =>
            (p.transactionRef && p.transactionRef.toLowerCase().includes(q)) ||
            (p.userEmail && p.userEmail.toLowerCase().includes(q)) ||
            (p.userName && p.userName.toLowerCase().includes(q))
        );
      }
      return res.status(200).json({ success: true, payments });
    }
  } catch (error) {
    next(error);
  }
};

export const updatePaymentStatus = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { status, notes } = req.body;
    const isMongo = getMongoStatus();

    if (isMongo) {
      const payment = await Payment.findById(id);
      if (!payment) return res.status(404).json({ success: false, message: 'Payment record not found' });
      if (status) payment.status = status;
      if (notes !== undefined) payment.notes = notes;
      await payment.save();
      return res.status(200).json({ success: true, message: 'Payment status updated', payment });
    } else {
      const idx = fallbackPayments.findIndex(p => (p._id ? p._id.toString() : p.id) === id);
      if (idx === -1) return res.status(404).json({ success: false, message: 'Payment record not found' });
      if (status) fallbackPayments[idx].status = status;
      if (notes !== undefined) fallbackPayments[idx].notes = notes;
      saveJsonData(PAYMENTS_FILE, fallbackPayments);
      return res.status(200).json({ success: true, message: 'Payment status updated', payment: fallbackPayments[idx] });
    }
  } catch (error) {
    next(error);
  }
};

// 6. Pickup Schedule Module
export const updatePickupSchedule = async (req, res, next) => {
  try {
    const { applicationId } = req.params;
    const { date, time, location, notes, notified } = req.body;
    const isMongo = getMongoStatus();

    if (isMongo) {
      const app = await Application.findById(applicationId);
      if (!app) return res.status(404).json({ success: false, message: 'Application not found' });
      app.pickupSchedule = {
        date: date || '',
        time: time || '',
        location: location || '',
        notes: notes || '',
        notified: Boolean(notified),
      };
      await app.save();
      return res.status(200).json({ success: true, message: 'Pickup schedule updated', application: app });
    } else {
      const idx = fallbackApps.findIndex(a => (a._id ? a._id.toString() : a.id) === applicationId);
      if (idx === -1) return res.status(404).json({ success: false, message: 'Application not found' });
      fallbackApps[idx].pickupSchedule = {
        date: date || '',
        time: time || '',
        location: location || '',
        notes: notes || '',
        notified: Boolean(notified),
      };
      saveJsonData(APPS_FILE, fallbackApps);
      return res.status(200).json({ success: true, message: 'Pickup schedule updated', application: fallbackApps[idx] });
    }
  } catch (error) {
    next(error);
  }
};

// 7. Admin Settings & Profile
export const getAdminProfile = async (req, res, next) => {
  try {
    const userId = req.user.id;
    const isMongo = getMongoStatus();

    if (isMongo) {
      const user = await User.findById(userId).select('-password');
      if (!user) return res.status(404).json({ success: false, message: 'Admin user not found' });
      return res.status(200).json({ success: true, admin: user });
    } else {
      let users = loadJsonData(USERS_FILE, []);
      const user = users.find(u => (u._id ? u._id.toString() : u.id) === userId || u.role === 'admin');
      if (!user) {
        return res.status(200).json({
          success: true,
          admin: {
            id: userId,
            firstName: 'System',
            lastName: 'Administrator',
            email: req.user.email,
            role: 'admin',
          },
        });
      }
      const { password, ...rest } = user;
      return res.status(200).json({ success: true, admin: rest });
    }
  } catch (error) {
    next(error);
  }
};

export const changeAdminPassword = async (req, res, next) => {
  try {
    const userId = req.user.id;
    const { currentPassword, newPassword } = req.body;

    if (!newPassword || newPassword.length < 8) {
      return res.status(400).json({ success: false, message: 'New password must be at least 8 characters long' });
    }

    const isMongo = getMongoStatus();
    if (isMongo) {
      const user = await User.findById(userId);
      if (!user) return res.status(404).json({ success: false, message: 'User not found' });

      if (currentPassword) {
        const isMatch = await bcrypt.compare(currentPassword, user.password);
        if (!isMatch) return res.status(400).json({ success: false, message: 'Current password does not match' });
      }

      const salt = await bcrypt.genSalt(10);
      user.password = await bcrypt.hash(newPassword, salt);
      await user.save();
      return res.status(200).json({ success: true, message: 'Password updated successfully' });
    } else {
      let users = loadJsonData(USERS_FILE, []);
      const idx = users.findIndex(u => (u._id ? u._id.toString() : u.id) === userId || u.role === 'admin');
      if (idx !== -1) {
        const salt = await bcrypt.genSalt(10);
        users[idx].password = await bcrypt.hash(newPassword, salt);
        saveJsonData(USERS_FILE, users);
      }
      return res.status(200).json({ success: true, message: 'Password updated successfully' });
    }
  } catch (error) {
    next(error);
  }
};
