import express from 'express';
import {
  getAllCars,
  getCarById,
  createCar,
  updateCar,
  deleteCar,
  uploadCarImage,
} from '../controllers/cars.controller.js';
import { requireAdmin } from '../middleware/auth.middleware.js';

const router = express.Router();

// Public routes
router.get('/', getAllCars);
router.get('/:id', getCarById);

// Admin-only protected routes
router.post('/', requireAdmin, createCar);
router.put('/:id', requireAdmin, updateCar);
router.delete('/:id', requireAdmin, deleteCar);
router.post('/upload', requireAdmin, uploadCarImage);

export default router;
