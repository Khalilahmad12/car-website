import Car from '../models/Car.js';
import { getMongoStatus } from './db.js';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const CARS_FILE = path.resolve(__dirname, '../../.cars_data.json');

export const CARS_SEED_DATA = [
  {
    customId: 'car-cla',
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
      'https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&q=80&w=800'
    ],
    tags: ['FREE DELIVERY AVAILABLE', '3 MONTHS INCLUSIVE WARRANTY'],
    year: 2016,
    subtitle: '1.6 CLA180 AMG Line Edition 4dr',
    isAvailable: true,
  },
  {
    customId: 'car-1',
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
      'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&q=80&w=600',
      'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&q=80&w=800'
    ],
    tags: ['FREE DELIVERY AVAILABLE', '3 MONTHS INCLUSIVE WARRANTY'],
    year: 2018,
    subtitle: '2.0 auto with premium pack',
    isAvailable: true,
  },
  {
    customId: 'car-2',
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
      'https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&q=80&w=600',
      'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&q=80&w=600',
      'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&q=80&w=600'
    ],
    tags: ['FREE DELIVERY AVAILABLE', '3 MONTHS INCLUSIVE WARRANTY'],
    year: 2018,
    subtitle: '2.0 auto with premium pack',
    isAvailable: true,
  },
  {
    customId: 'car-3',
    make: 'JAGUAR',
    model: 'E PACE',
    type: 'MPV',
    price: 32,
    transmission: 'Automatic',
    fuel: 'Petrol',
    seats: 5,
    emissions: '147 g/km',
    image: 'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&q=80&w=800',
    images: [
      'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&q=80&w=600',
      'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&q=80&w=600',
      'https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&q=80&w=600'
    ],
    tags: ['FREE DELIVERY AVAILABLE', '3 MONTHS INCLUSIVE WARRANTY'],
    year: 2018,
    subtitle: '2.0 auto with premium pack',
    isAvailable: true,
  },
  {
    customId: 'car-4',
    make: 'JAGUAR',
    model: 'E PACE',
    type: 'MPV',
    price: 32,
    transmission: 'Automatic',
    fuel: 'Petrol',
    seats: 5,
    emissions: '147 g/km',
    image: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&q=80&w=800',
    images: [
      'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&q=80&w=600',
      'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&q=80&w=600',
      'https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&q=80&w=600'
    ],
    tags: ['FREE DELIVERY AVAILABLE', '3 MONTHS INCLUSIVE WARRANTY'],
    year: 2018,
    subtitle: '2.0 auto with premium pack',
    isAvailable: true,
  },
  {
    customId: 'car-5',
    make: 'JAGUAR',
    model: 'E PACE',
    type: 'MPV',
    price: 32,
    transmission: 'Automatic',
    fuel: 'Petrol',
    seats: 5,
    emissions: '147 g/km',
    image: 'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&q=80&w=800',
    images: [
      'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&q=80&w=600',
      'https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&q=80&w=600',
      'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&q=80&w=600'
    ],
    tags: ['FREE DELIVERY AVAILABLE', '3 MONTHS INCLUSIVE WARRANTY'],
    year: 2018,
    subtitle: '2.0 auto with premium pack',
    isAvailable: true,
  },
  {
    customId: 'car-6',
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
      'https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&q=80&w=600',
      'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&q=80&w=600',
      'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&q=80&w=600'
    ],
    tags: ['FREE DELIVERY AVAILABLE', '3 MONTHS INCLUSIVE WARRANTY'],
    year: 2018,
    subtitle: '2.0 auto with premium pack',
    isAvailable: true,
  },
  {
    customId: 'car-7',
    make: 'LAND ROVER',
    model: 'EVOQUE D150',
    type: 'MPV',
    price: 35,
    transmission: 'Automatic',
    fuel: 'Diesel',
    seats: 5,
    emissions: '143 g/km',
    image: 'https://images.unsplash.com/photo-1606016159991-dfe4f2746ad5?auto=format&fit=crop&q=80&w=600',
    images: [
      'https://images.unsplash.com/photo-1606016159991-dfe4f2746ad5?auto=format&fit=crop&q=80&w=600',
      'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&q=80&w=600',
      'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&q=80&w=600'
    ],
    tags: ['FREE DELIVERY AVAILABLE', 'ZERO RENTAL DEPOSIT'],
    year: 2019,
    subtitle: '2.0 D150 S Auto premium',
    isAvailable: true,
  },
  {
    customId: 'car-8',
    make: 'FORD',
    model: 'FIESTA ST-LINE',
    type: 'MPV',
    price: 24,
    transmission: 'Manual',
    fuel: 'Petrol',
    seats: 5,
    emissions: '109 g/km',
    image: 'https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb?auto=format&fit=crop&q=80&w=600',
    images: [
      'https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb?auto=format&fit=crop&q=80&w=600',
      'https://images.unsplash.com/photo-1541899481282-d53bffe3c35d?auto=format&fit=crop&q=80&w=600',
      'https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&q=80&w=600',
      'https://images.unsplash.com/photo-1614162692292-7ac56d7f7f1e?auto=format&fit=crop&q=80&w=600'
    ],
    tags: ['FREE DELIVERY AVAILABLE', 'LOW INSURANCE GROUP'],
    year: 2020,
    subtitle: '1.0 EcoBoost manual sport',
    isAvailable: true,
  },
  {
    customId: 'car-9',
    make: 'VOLKSWAGEN',
    model: 'GOLF TECH',
    type: 'MPV',
    price: 28,
    transmission: 'Manual',
    fuel: 'Petrol',
    seats: 5,
    emissions: '115 g/km',
    image: 'https://images.unsplash.com/photo-1541899481282-d53bffe3c35d?auto=format&fit=crop&q=80&w=600',
    images: [
      'https://images.unsplash.com/photo-1541899481282-d53bffe3c35d?auto=format&fit=crop&q=80&w=600',
      'https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb?auto=format&fit=crop&q=80&w=600',
      'https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&q=80&w=600',
      'https://images.unsplash.com/photo-1614162692292-7ac56d7f7f1e?auto=format&fit=crop&q=80&w=600'
    ],
    tags: ['FREE DELIVERY AVAILABLE', 'NATIONWIDE DEALS'],
    year: 2019,
    subtitle: '1.5 TSI Evo Match',
    isAvailable: true,
  },
  {
    customId: 'car-10',
    make: 'BMW',
    model: '3 SERIES SPORT',
    type: 'MPV',
    price: 38,
    transmission: 'Automatic',
    fuel: 'Diesel',
    seats: 5,
    emissions: '132 g/km',
    image: 'https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&q=80&w=600',
    images: [
      'https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&q=80&w=600',
      'https://images.unsplash.com/photo-1541899481282-d53bffe3c35d?auto=format&fit=crop&q=80&w=600',
      'https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb?auto=format&fit=crop&q=80&w=600',
      'https://images.unsplash.com/photo-1614162692292-7ac56d7f7f1e?auto=format&fit=crop&q=80&w=600'
    ],
    tags: ['BUSINESS CLASS PREMIUM', 'EXECUTIVE TECH PACK'],
    year: 2019,
    subtitle: '2.0 sDrive18d Sport Auto',
    isAvailable: true,
  },
  {
    customId: 'car-11',
    make: 'PORSCHE',
    model: 'TAYCAN 4S',
    type: 'MPV',
    price: 39,
    transmission: 'Automatic',
    fuel: 'Electric',
    seats: 5,
    emissions: '0 g/km',
    image: 'https://images.unsplash.com/photo-1614162692292-7ac56d7f7f1e?auto=format&fit=crop&q=80&w=600',
    images: [
      'https://images.unsplash.com/photo-1614162692292-7ac56d7f7f1e?auto=format&fit=crop&q=80&w=600',
      'https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&q=80&w=600',
      'https://images.unsplash.com/photo-1541899481282-d53bffe3c35d?auto=format&fit=crop&q=80&w=600',
      'https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb?auto=format&fit=crop&q=80&w=600'
    ],
    tags: ['EXPRESS DELIVERY AVAILABLE', 'HIGH PERFORMANCE EDITION'],
    year: 2021,
    subtitle: 'Performance Battery Plus auto',
    isAvailable: true,
  },
  {
    customId: 'car-12',
    make: 'MERCEDES-BENZ',
    model: 'C-CLASS AMG',
    type: 'MPV',
    price: 38,
    transmission: 'Automatic',
    fuel: 'Diesel',
    seats: 5,
    emissions: '124 g/km',
    image: 'https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?auto=format&fit=crop&q=80&w=600',
    images: [
      'https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?auto=format&fit=crop&q=80&w=600',
      'https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&q=80&w=600',
      'https://images.unsplash.com/photo-1541899481282-d53bffe3c35d?auto=format&fit=crop&q=80&w=600',
      'https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb?auto=format&fit=crop&q=80&w=600'
    ],
    tags: ['EXPRESS DELIVERY AVAILABLE', 'HIGH PERFORMANCE EDITION'],
    year: 2021,
    subtitle: 'Performance premium auto',
    isAvailable: true,
  }
];

export const ensureCarsSeeded = async () => {
  try {
    const isMongo = getMongoStatus();
    if (isMongo) {
      const count = await Car.countDocuments();
      if (count === 0) {
        console.log('[Cars Migration] MongoDB cars collection empty. Seeding initial 13 cars...');
        await Car.insertMany(CARS_SEED_DATA);
        console.log('[Cars Migration] Seeded 13 cars into MongoDB successfully.');
      }
    }

    // Also sync fallback JSON file if missing or empty
    let fileCars = [];
    if (fs.existsSync(CARS_FILE)) {
      try {
        fileCars = JSON.parse(fs.readFileSync(CARS_FILE, 'utf-8'));
      } catch (err) {
        fileCars = [];
      }
    }
    if (!Array.isArray(fileCars) || fileCars.length === 0) {
      console.log('[Cars Migration] Fallback JSON file empty. Writing seed data to .cars_data.json...');
      const seedWithIds = CARS_SEED_DATA.map(c => ({
        ...c,
        id: c.customId,
        createdAt: new Date().toISOString(),
      }));
      fs.writeFileSync(CARS_FILE, JSON.stringify(seedWithIds, null, 2), 'utf-8');
    }
  } catch (error) {
    console.error('[Cars Migration] Error seeding cars:', error.message);
  }
};
