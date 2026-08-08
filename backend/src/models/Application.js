import mongoose from 'mongoose';

const applicationSchema = new mongoose.Schema(
  {
    refNumber: {
      type: String,
      required: true,
      unique: true,
      trim: true,
    },
    firstName: {
      type: String,
      required: true,
      trim: true,
    },
    lastName: {
      type: String,
      required: true,
      trim: true,
    },
    email: {
      type: String,
      required: true,
      trim: true,
      lowercase: true,
    },
    phone: {
      type: String,
      default: '',
      trim: true,
    },
    carId: {
      type: String,
      default: '',
    },
    carName: {
      type: String,
      default: 'Selected Vehicle',
    },
    passportUrl: {
      type: String,
      default: '',
    },
    bankStatementUrl: {
      type: String,
      default: '',
    },
    dlFrontUrl: {
      type: String,
      default: '',
    },
    dlBackUrl: {
      type: String,
      default: '',
    },
    status: {
      type: String,
      enum: ['Pending', 'Under Review', 'Approved', 'Rejected'],
      default: 'Pending',
    },
    adminNotes: {
      type: String,
      default: '',
    },
    pickupSchedule: {
      date: { type: String, default: '' },
      time: { type: String, default: '' },
      location: { type: String, default: '' },
      notes: { type: String, default: '' },
      notified: { type: Boolean, default: false },
    },
  },
  {
    timestamps: true,
  }
);

const Application = mongoose.models.Application || mongoose.model('Application', applicationSchema);

export default Application;
