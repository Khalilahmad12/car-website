import Car from '../models/Car.js';
import { getMongoStatus } from '../config/db.js';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const CARS_FILE = path.resolve(__dirname, '../../.cars_data.json');
const UPLOADS_DIR = path.resolve(__dirname, '../../uploads');

// Ensure uploads directory exists
if (!fs.existsSync(UPLOADS_DIR)) {
  fs.mkdirSync(UPLOADS_DIR, { recursive: true });
}

// Helpers for JSON fallback
const loadCarsFile = () => {
  try {
    if (fs.existsSync(CARS_FILE)) {
      return JSON.parse(fs.readFileSync(CARS_FILE, 'utf-8'));
    }
  } catch (err) {
    console.error('Error reading .cars_data.json:', err.message);
  }
  return [];
};

const saveCarsFile = (data) => {
  try {
    fs.writeFileSync(CARS_FILE, JSON.stringify(data, null, 2), 'utf-8');
  } catch (err) {
    console.error('Error writing .cars_data.json:', err.message);
  }
};

// GET /api/cars (Public)
export const getAllCars = async (req, res, next) => {
  try {
    const isMongo = getMongoStatus();
    const { search, make, type, maxPrice, isAvailable } = req.query;

    if (isMongo) {
      let query = {};
      if (isAvailable !== undefined) {
        query.isAvailable = isAvailable === 'true';
      }
      if (type && type !== 'All') {
        query.type = { $regex: new RegExp(`^${type}$`, 'i') };
      }
      if (make && make !== 'All') {
        query.make = { $regex: new RegExp(`^${make}$`, 'i') };
      }
      if (maxPrice) {
        query.price = { $lte: Number(maxPrice) };
      }
      if (search) {
        const regex = new RegExp(search, 'i');
        query.$or = [{ make: regex }, { model: regex }, { subtitle: regex }, { type: regex }];
      }

      let cars = await Car.find(query).sort({ createdAt: -1 });
      const formatted = cars.map(c => {
        const obj = c.toJSON();
        obj.id = obj.id || obj._id || obj.customId;
        return obj;
      });
      return res.status(200).json({ success: true, count: formatted.length, cars: formatted });
    } else {
      let cars = loadCarsFile();
      if (isAvailable !== undefined) {
        cars = cars.filter(c => String(c.isAvailable) === String(isAvailable));
      }
      if (type && type !== 'All') {
        cars = cars.filter(c => c.type && c.type.toLowerCase() === type.toLowerCase());
      }
      if (make && make !== 'All') {
        cars = cars.filter(c => c.make && c.make.toLowerCase() === make.toLowerCase());
      }
      if (maxPrice) {
        cars = cars.filter(c => Number(c.price) <= Number(maxPrice));
      }
      if (search) {
        const q = search.toLowerCase();
        cars = cars.filter(
          c =>
            (c.make && c.make.toLowerCase().includes(q)) ||
            (c.model && c.model.toLowerCase().includes(q)) ||
            (c.subtitle && c.subtitle.toLowerCase().includes(q))
        );
      }
      return res.status(200).json({ success: true, count: cars.length, cars });
    }
  } catch (error) {
    next(error);
  }
};

// GET /api/cars/:id (Public)
export const getCarById = async (req, res, next) => {
  try {
    const { id } = req.params;
    const isMongo = getMongoStatus();

    if (isMongo) {
      let car = null;
      if (id.match(/^[0-9a-fA-F]{24}$/)) {
        car = await Car.findById(id);
      }
      if (!car) {
        car = await Car.findOne({ customId: id });
      }
      if (!car) {
        return res.status(404).json({ success: false, message: 'Car not found' });
      }
      const obj = car.toJSON();
      obj.id = obj.id || obj._id || obj.customId;
      return res.status(200).json({ success: true, car: obj });
    } else {
      const cars = loadCarsFile();
      const car = cars.find(
        c => c.id === id || c.customId === id || (c._id && c._id.toString() === id)
      );
      if (!car) {
        return res.status(404).json({ success: false, message: 'Car not found' });
      }
      return res.status(200).json({ success: true, car });
    }
  } catch (error) {
    next(error);
  }
};

// POST /api/cars (Protected: Admin)
export const createCar = async (req, res, next) => {
  try {
    const {
      make,
      model,
      type,
      price,
      transmission,
      fuel,
      seats,
      emissions,
      image,
      images,
      tags,
      year,
      subtitle,
      isAvailable,
      customId,
    } = req.body;

    if (!make || !model || price === undefined) {
      return res
        .status(400)
        .json({ success: false, message: 'Make, model, and price are required fields.' });
    }

    const isMongo = getMongoStatus();

    if (isMongo) {
      const newCar = await Car.create({
        customId: customId || 'car-' + Date.now(),
        make,
        model,
        type: type || 'Sedan',
        price: Number(price),
        transmission: transmission || 'Automatic',
        fuel: fuel || 'Petrol',
        seats: Number(seats) || 5,
        emissions: emissions || '124 g/km',
        image: image || 'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&q=80&w=800',
        images: Array.isArray(images) && images.length > 0 ? images : [image].filter(Boolean),
        tags: Array.isArray(tags) ? tags : ['FREE DELIVERY AVAILABLE'],
        year: Number(year) || 2020,
        subtitle: subtitle || '',
        isAvailable: isAvailable !== undefined ? Boolean(isAvailable) : true,
      });

      const obj = newCar.toJSON();
      obj.id = obj.id || obj._id || obj.customId;

      // Sync fallback JSON file
      const currentFileCars = loadCarsFile();
      currentFileCars.unshift(obj);
      saveCarsFile(currentFileCars);

      return res.status(201).json({ success: true, message: 'Car created successfully', car: obj });
    } else {
      const cars = loadCarsFile();
      const newCar = {
        id: customId || 'car-' + Date.now(),
        customId: customId || 'car-' + Date.now(),
        make,
        model,
        type: type || 'Sedan',
        price: Number(price),
        transmission: transmission || 'Automatic',
        fuel: fuel || 'Petrol',
        seats: Number(seats) || 5,
        emissions: emissions || '124 g/km',
        image: image || 'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&q=80&w=800',
        images: Array.isArray(images) && images.length > 0 ? images : [image].filter(Boolean),
        tags: Array.isArray(tags) ? tags : ['FREE DELIVERY AVAILABLE'],
        year: Number(year) || 2020,
        subtitle: subtitle || '',
        isAvailable: isAvailable !== undefined ? Boolean(isAvailable) : true,
        createdAt: new Date().toISOString(),
      };
      cars.unshift(newCar);
      saveCarsFile(cars);
      return res.status(201).json({ success: true, message: 'Car created successfully', car: newCar });
    }
  } catch (error) {
    next(error);
  }
};

// PUT /api/cars/:id (Protected: Admin)
export const updateCar = async (req, res, next) => {
  try {
    const { id } = req.params;
    const isMongo = getMongoStatus();

    const updateData = { ...req.body };
    if (updateData.price !== undefined) updateData.price = Number(updateData.price);
    if (updateData.seats !== undefined) updateData.seats = Number(updateData.seats);
    if (updateData.year !== undefined) updateData.year = Number(updateData.year);

    if (isMongo) {
      let car = null;
      if (id.match(/^[0-9a-fA-F]{24}$/)) {
        car = await Car.findByIdAndUpdate(id, updateData, { new: true, runValidators: true });
      }
      if (!car) {
        car = await Car.findOneAndUpdate({ customId: id }, updateData, { new: true });
      }
      if (!car) {
        return res.status(404).json({ success: false, message: 'Car not found' });
      }
      const obj = car.toJSON();
      obj.id = obj.id || obj._id || obj.customId;

      // Sync fallback JSON file
      const currentFileCars = loadCarsFile();
      const idx = currentFileCars.findIndex(
        c => c.id === id || c.customId === id || (c._id && c._id.toString() === id)
      );
      if (idx !== -1) {
        currentFileCars[idx] = { ...currentFileCars[idx], ...obj };
        saveCarsFile(currentFileCars);
      }

      return res.status(200).json({ success: true, message: 'Car updated successfully', car: obj });
    } else {
      const cars = loadCarsFile();
      const idx = cars.findIndex(
        c => c.id === id || c.customId === id || (c._id && c._id.toString() === id)
      );
      if (idx === -1) {
        return res.status(404).json({ success: false, message: 'Car not found' });
      }
      cars[idx] = { ...cars[idx], ...updateData };
      saveCarsFile(cars);
      return res.status(200).json({ success: true, message: 'Car updated successfully', car: cars[idx] });
    }
  } catch (error) {
    next(error);
  }
};

// DELETE /api/cars/:id (Protected: Admin)
export const deleteCar = async (req, res, next) => {
  try {
    const { id } = req.params;
    const isMongo = getMongoStatus();

    if (isMongo) {
      let car = null;
      if (id.match(/^[0-9a-fA-F]{24}$/)) {
        car = await Car.findByIdAndDelete(id);
      }
      if (!car) {
        car = await Car.findOneAndDelete({ customId: id });
      }

      // Sync fallback JSON file
      const currentFileCars = loadCarsFile();
      const updatedCars = currentFileCars.filter(
        c => c.id !== id && c.customId !== id && (!c._id || c._id.toString() !== id)
      );
      saveCarsFile(updatedCars);

      return res.status(200).json({ success: true, message: 'Car deleted successfully' });
    } else {
      const cars = loadCarsFile();
      const initialLength = cars.length;
      const filtered = cars.filter(
        c => c.id !== id && c.customId !== id && (!c._id || c._id.toString() !== id)
      );
      if (filtered.length === initialLength) {
        return res.status(404).json({ success: false, message: 'Car not found' });
      }
      saveCarsFile(filtered);
      return res.status(200).json({ success: true, message: 'Car deleted successfully' });
    }
  } catch (error) {
    next(error);
  }
};

// POST /api/cars/upload (Protected: Admin)
export const uploadCarImage = async (req, res, next) => {
  try {
    const { imageBase64, filename } = req.body;
    if (!imageBase64) {
      return res.status(400).json({ success: false, message: 'Base64 image string required' });
    }

    const matches = imageBase64.match(/^data:([A-Za-z-+\/]+);base64,(.+)$/);
    if (!matches || matches.length !== 3) {
      return res.status(400).json({ success: false, message: 'Invalid base64 format' });
    }

    const ext = matches[1].split('/')[1] || 'jpeg';
    const buffer = Buffer.from(matches[2], 'base64');
    const safeName = `car_${Date.now()}_${Math.random().toString(36).substring(2, 7)}.${ext}`;
    const filePath = path.join(UPLOADS_DIR, safeName);

    fs.writeFileSync(filePath, buffer);
    const imageUrl = `/uploads/${safeName}`;

    return res.status(200).json({ success: true, url: imageUrl });
  } catch (error) {
    next(error);
  }
};
