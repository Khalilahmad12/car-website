import 'dotenv/config';
import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import fs from 'fs';
import app from './app.js';
import { connectDB } from './config/db.js';
import { ensureAdminUser } from './config/initAdmin.js';
import { ensureCarsSeeded } from './config/seedCars.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Use port 5000 in dev mode (so Vite can run on 3000 and proxy /api to 5000), or process.env.PORT in production
const PORT = process.env.NODE_ENV === 'production'
  ? (process.env.PORT || 3000)
  : (process.env.BACKEND_PORT || 5000);

// Connect to Database & initialize permanent admin user & seed cars
(async () => {
  await connectDB();
  await ensureAdminUser();
  await ensureCarsSeeded();
})();

// Resolve path to frontend build output directory
const distPath = path.resolve(__dirname, '../../frontend/dist');

// Serve static assets from frontend/dist if available
if (fs.existsSync(distPath)) {
  app.use(express.static(distPath));

  // SPA fallback for client-side routing
  app.use((req, res) => {
    if (req.path.startsWith('/api')) {
      return res.status(404).json({ success: false, message: 'API endpoint not found' });
    }
    res.sendFile(path.join(distPath, 'index.html'));
  });
}

app.listen(PORT, () => {
  console.log(`Backend server running on port ${PORT}`);
});
