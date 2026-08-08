import mongoose from 'mongoose';

const paymentSchema = new mongoose.Schema(
  {
    transactionRef: { type: String, required: true, unique: true },
    userEmail: { type: String, required: true, trim: true, lowercase: true },
    userName: { type: String, required: true },
    amount: { type: Number, required: true },
    paymentType: { type: String, default: 'Rental Payment' }, // e.g. Deposit, Insurance, Monthly Rent
    status: {
      type: String,
      enum: ['Verified', 'Pending', 'Failed'],
      default: 'Pending',
    },
    paymentMethod: { type: String, default: 'Bank Transfer / Card' },
    notes: { type: String, default: '' },
  },
  {
    timestamps: true,
  }
);

const Payment = mongoose.models.Payment || mongoose.model('Payment', paymentSchema);

export default Payment;
