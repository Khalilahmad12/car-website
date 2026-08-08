import express from 'express';
import { requireAdmin } from '../middleware/auth.middleware.js';
import {
  getDashboardStats,
  getApplications,
  updateApplicationStatus,
  getCars,
  createCar,
  updateCar,
  deleteCar,
  toggleCarAvailability,
  getUsers,
  toggleUserStatus,
  getPayments,
  updatePaymentStatus,
  updatePickupSchedule,
  getAdminProfile,
  changeAdminPassword,
} from '../controllers/admin.controller.js';

const router = express.Router();

// Apply requireAdmin middleware to ALL admin routes
router.use(requireAdmin);

// Dashboard stats
router.get('/stats', getDashboardStats);

// Applications
router.get('/applications', getApplications);
router.put('/applications/:id/status', updateApplicationStatus);

// Cars
router.get('/cars', getCars);
router.post('/cars', createCar);
router.put('/cars/:id', updateCar);
router.delete('/cars/:id', deleteCar);
router.patch('/cars/:id/availability', toggleCarAvailability);

// Users
router.get('/users', getUsers);
router.patch('/users/:id/status', toggleUserStatus);

// Payments
router.get('/payments', getPayments);
router.put('/payments/:id/verify', updatePaymentStatus);

// Pickup Schedule
router.put('/pickup-schedules/:applicationId', updatePickupSchedule);

// Admin Profile & Settings
router.get('/profile', getAdminProfile);
router.put('/change-password', changeAdminPassword);

export default router;
