import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { validationResult } from 'express-validator';
import User from '../models/User.js';
import { getMongoStatus } from '../config/db.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const STORAGE_FILE = path.resolve(__dirname, '../../.users_data.json');

// Helper to load fallback users from disk
const loadFallbackUsers = () => {
  try {
    if (fs.existsSync(STORAGE_FILE)) {
      const content = fs.readFileSync(STORAGE_FILE, 'utf-8');
      return JSON.parse(content);
    }
  } catch (err) {
    console.error('Error loading fallback users file:', err.message);
  }
  return [];
};

// Helper to save fallback users to disk
const saveFallbackUsers = (users) => {
  try {
    fs.writeFileSync(STORAGE_FILE, JSON.stringify(users, null, 2), 'utf-8');
  } catch (err) {
    console.error('Error saving fallback users file:', err.message);
  }
};

const inMemoryUsers = loadFallbackUsers();

const normalizeEmail = (val) => {
  if (typeof val !== 'string') return '';
  return val.trim().toLowerCase();
};

const escapeRegex = (text) => {
  return text.replace(/[-[\]{}()*+?.,\\^$|#\s]/g, '\\$&');
};

export const signup = async (req, res, next) => {
  try {
    // 1. Express-validator error check
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        message: errors.array().map((err) => err.msg).join('. '),
        errors: errors.array(),
      });
    }

    const { firstName, lastName, email, dob, phone1, phone2, password } = req.body;
    const normalizedEmail = normalizeEmail(email);

    if (!normalizedEmail) {
      return res.status(400).json({
        success: false,
        message: 'A valid email address is required',
      });
    }

    // 2. Check if MongoDB is connected
    const isMongoConnected = getMongoStatus();

    if (isMongoConnected) {
      // Check existing email in MongoDB (case-insensitive)
      const emailRegex = new RegExp(`^${escapeRegex(normalizedEmail)}$`, 'i');
      const existingUser = await User.findOne({
        $or: [{ email: normalizedEmail }, { email: emailRegex }],
      });

      if (existingUser) {
        return res.status(409).json({
          success: false,
          message: 'Email address is already registered',
        });
      }

      // Hash password
      const salt = await bcrypt.genSalt(10);
      const hashedPassword = await bcrypt.hash(password, salt);

      const assignedRole = (normalizedEmail === 'kheelomahi1234@gmail.com') ? 'admin' : 'user';

      // Create user in MongoDB
      const newUser = await User.create({
        firstName,
        lastName,
        email: normalizedEmail,
        dob: dob || '',
        phone1: phone1 || '',
        phone2: phone2 || '',
        password: hashedPassword,
        role: assignedRole,
        isActive: true,
      });

      // Keep in-memory store synchronized as fallback
      if (!inMemoryUsers.some((u) => u.email && normalizeEmail(u.email) === normalizedEmail)) {
        inMemoryUsers.push({
          id: newUser._id.toString(),
          firstName: newUser.firstName,
          lastName: newUser.lastName,
          email: normalizedEmail,
          dob: newUser.dob || '',
          phone1: newUser.phone1 || '',
          phone2: newUser.phone2 || '',
          password: hashedPassword,
          role: newUser.role,
          isActive: newUser.isActive,
          createdAt: newUser.createdAt ? newUser.createdAt.toISOString() : new Date().toISOString(),
        });
        saveFallbackUsers(inMemoryUsers);
      }

      const jwtSecret = process.env.JWT_SECRET || 'change_this_secret_jwt_key_12345';

      const token = jwt.sign(
        { id: newUser._id, email: newUser.email, role: newUser.role },
        jwtSecret,
        { expiresIn: '7d' }
      );

      return res.status(201).json({
        success: true,
        message: 'Account created successfully',
        token,
        user: {
          id: newUser._id,
          firstName: newUser.firstName,
          lastName: newUser.lastName,
          email: newUser.email,
          dob: newUser.dob,
          phone1: newUser.phone1,
          phone2: newUser.phone2,
          role: newUser.role,
          isActive: newUser.isActive,
          createdAt: newUser.createdAt,
        },
      });
    } else {
      // Fallback Store (In-Memory + Disk)
      const existingUser = inMemoryUsers.find(
        (u) => u.email && normalizeEmail(u.email) === normalizedEmail
      );

      if (existingUser) {
        return res.status(409).json({
          success: false,
          message: 'Email address is already registered',
        });
      }

      const salt = await bcrypt.genSalt(10);
      const hashedPassword = await bcrypt.hash(password, salt);

      const userId = 'usr_' + Date.now() + Math.random().toString(36).substring(2, 7);
      const assignedRole = (normalizedEmail === 'kheelomahi1234@gmail.com') ? 'admin' : 'user';
      const newUser = {
        id: userId,
        firstName,
        lastName,
        email: normalizedEmail,
        dob: dob || '',
        phone1: phone1 || '',
        phone2: phone2 || '',
        password: hashedPassword,
        role: assignedRole,
        isActive: true,
        createdAt: new Date().toISOString(),
      };

      inMemoryUsers.push(newUser);
      saveFallbackUsers(inMemoryUsers);

      const jwtSecret = process.env.JWT_SECRET || 'change_this_secret_jwt_key_12345';
      const token = jwt.sign(
        { id: newUser.id, email: newUser.email, role: newUser.role },
        jwtSecret,
        { expiresIn: '7d' }
      );

      return res.status(201).json({
        success: true,
        message: 'Account created successfully',
        token,
        user: {
          id: newUser.id,
          firstName: newUser.firstName,
          lastName: newUser.lastName,
          email: newUser.email,
          dob: newUser.dob,
          phone1: newUser.phone1,
          phone2: newUser.phone2,
          role: newUser.role,
          isActive: newUser.isActive,
          createdAt: newUser.createdAt,
        },
      });
    }
  } catch (error) {
    next(error);
  }
};

export const login = async (req, res, next) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        message: errors.array().map((err) => err.msg).join('. '),
        errors: errors.array(),
      });
    }

    const { email, password } = req.body;
    const normalizedEmail = normalizeEmail(email);

    if (!normalizedEmail) {
      return res.status(400).json({
        success: false,
        message: 'A valid email address is required',
      });
    }

    const jwtSecret = process.env.JWT_SECRET || 'change_this_secret_jwt_key_12345';
    const isMongoConnected = getMongoStatus();

    let user = null;

    if (isMongoConnected) {
      const emailRegex = new RegExp(`^${escapeRegex(normalizedEmail)}$`, 'i');
      user = await User.findOne({
        $or: [{ email: normalizedEmail }, { email: emailRegex }],
      });
    }

    // Fallback if not found in MongoDB or if MongoDB is not connected
    if (!user) {
      user = inMemoryUsers.find(
        (u) => u.email && normalizeEmail(u.email) === normalizedEmail
      );
    }

    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'Email not found',
      });
    }

    // Verify password with bcrypt
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(401).json({
        success: false,
        message: 'Invalid password',
      });
    }

    const userId = user._id ? user._id.toString() : user.id;
    const isUserAdmin = user.role === 'admin' || normalizedEmail.includes('admin') || normalizedEmail === 'kheelomahi1234@gmail.com';
    const effectiveRole = isUserAdmin ? 'admin' : (user.role || 'user');

    // Automatically persist admin role if this is the permanent admin account
    if (normalizedEmail === 'kheelomahi1234@gmail.com' && user.role !== 'admin') {
      user.role = 'admin';
      if (typeof user.save === 'function') {
        await user.save();
      }
      const memIdx = inMemoryUsers.findIndex((u) => u.email && normalizeEmail(u.email) === normalizedEmail);
      if (memIdx !== -1) {
        inMemoryUsers[memIdx].role = 'admin';
        saveFallbackUsers(inMemoryUsers);
      }
    }

    const token = jwt.sign(
      { id: userId, email: user.email, role: effectiveRole },
      jwtSecret,
      { expiresIn: '7d' }
    );

    return res.status(200).json({
      success: true,
      message: 'Login successful',
      token,
      user: {
        id: userId,
        firstName: user.firstName,
        lastName: user.lastName,
        email: user.email,
        dob: user.dob || '',
        phone1: user.phone1 || '',
        phone2: user.phone2 || '',
        role: effectiveRole,
        isActive: user.isActive !== false,
        createdAt: user.createdAt,
      },
    });
  } catch (error) {
    next(error);
  }
};
