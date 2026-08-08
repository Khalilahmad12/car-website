import express from 'express';
import cors from 'cors';
import morgan from 'morgan';
import path from 'path';
import { fileURLToPath } from 'url';
import authRoutes from './routes/auth.routes.js';
import adminRoutes from './routes/admin.routes.js';
import carsRoutes from './routes/cars.routes.js';
import { errorHandler } from './middleware/error.middleware.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();

// Request logging middleware
app.use(morgan('dev'));

// Detailed request logging for debugging API connections
app.use((req, res, next) => {
  console.log(`[API LOG ${new Date().toISOString()}] ${req.method} ${req.originalUrl} - Origin: ${req.headers.origin || 'none'}`);
  next();
});

// CORS configuration - allow all origins dynamically to support local dev & Cloud Run preview
app.use(
  cors({
    origin: true,
    credentials: true,
  })
);

// Body parsing middleware (higher limit for image uploads)
app.use(express.json({ limit: '20mb' }));
app.use(express.urlencoded({ extended: true, limit: '20mb' }));

// Serve uploaded static files
app.use('/uploads', express.static(path.resolve(__dirname, '../uploads')));

// Health check route
app.get('/api/health', (req, res) => {
  res.json({
    status: 'ok',
    message: 'Backend server is running successfully',
    timestamp: new Date().toISOString(),
  });
});

// API Routes
app.use('/api/auth', authRoutes);
app.use('/api/admin', adminRoutes);
app.use('/api/cars', carsRoutes);

// Centralized error handling middleware
app.use(errorHandler);

export default app;

