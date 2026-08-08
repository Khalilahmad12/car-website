import mongoose from 'mongoose';

let isMongoConnected = false;

export const connectDB = async () => {
  const mongoURI = process.env.MONGODB_URI || 'mongodb://localhost:27017/appdb';
  try {
    const conn = await mongoose.connect(mongoURI, {
      serverSelectionTimeoutMS: 3000,
    });
    isMongoConnected = true;
    console.log(`MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    isMongoConnected = false;
    console.warn(`MongoDB Connection Warning: ${error.message}`);
    console.warn('Running with fallback in-memory store mode for auth testing if MongoDB service is unavailable.');
  }
};

export const getMongoStatus = () => {
  return (mongoose.connection && mongoose.connection.readyState === 1) || isMongoConnected;
};
