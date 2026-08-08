import bcrypt from 'bcryptjs';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import User from '../models/User.js';
import { getMongoStatus } from './db.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const STORAGE_FILE = path.resolve(__dirname, '../../.users_data.json');

export const PERMANENT_ADMIN_EMAIL = 'kheelomahi1234@gmail.com';

/**
 * Ensures that the permanent administrator account (kheelomahi1234@gmail.com)
 * exists and has the 'admin' role in both MongoDB and the fallback JSON file store.
 */
export const ensureAdminUser = async () => {
  try {
    const normalizedEmail = PERMANENT_ADMIN_EMAIL.toLowerCase();

    // 1. Ensure in MongoDB if connected
    if (getMongoStatus()) {
      let admin = await User.findOne({ email: normalizedEmail });
      if (admin) {
        if (admin.role !== 'admin') {
          admin.role = 'admin';
          await admin.save();
          console.log(`[INIT ADMIN] Updated existing user ${PERMANENT_ADMIN_EMAIL} to admin role in MongoDB.`);
        }
      } else {
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash('AdminPassword123!', salt);
        await User.create({
          firstName: 'Simon',
          lastName: 'Burns',
          email: normalizedEmail,
          phone1: '03466273523',
          password: hashedPassword,
          role: 'admin',
          isActive: true,
        });
        console.log(`[INIT ADMIN] Created permanent admin user ${PERMANENT_ADMIN_EMAIL} in MongoDB.`);
      }
    }

    // 2. Ensure in fallback JSON storage
    let users = [];
    if (fs.existsSync(STORAGE_FILE)) {
      try {
        const content = fs.readFileSync(STORAGE_FILE, 'utf-8');
        users = JSON.parse(content);
      } catch (e) {
        users = [];
      }
    }

    let userInFile = users.find(u => u.email && u.email.toLowerCase() === normalizedEmail);
    if (userInFile) {
      if (userInFile.role !== 'admin') {
        userInFile.role = 'admin';
        fs.writeFileSync(STORAGE_FILE, JSON.stringify(users, null, 2), 'utf-8');
        console.log(`[INIT ADMIN] Updated existing user ${PERMANENT_ADMIN_EMAIL} to admin role in JSON storage.`);
      }
    } else {
      const salt = await bcrypt.genSalt(10);
      const hashedPassword = await bcrypt.hash('AdminPassword123!', salt);
      const newAdmin = {
        id: 'usr_' + Date.now() + Math.random().toString(36).substring(2, 7),
        firstName: 'Simon',
        lastName: 'Burns',
        email: normalizedEmail,
        phone1: '03466273523',
        password: hashedPassword,
        role: 'admin',
        isActive: true,
        createdAt: new Date().toISOString(),
      };
      users.push(newAdmin);
      fs.writeFileSync(STORAGE_FILE, JSON.stringify(users, null, 2), 'utf-8');
      console.log(`[INIT ADMIN] Created permanent admin user ${PERMANENT_ADMIN_EMAIL} in JSON storage.`);
    }
  } catch (error) {
    console.error('[INIT ADMIN ERROR]:', error.message);
  }
};
