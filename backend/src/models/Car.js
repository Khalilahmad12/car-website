import mongoose from 'mongoose';

const carSchema = new mongoose.Schema(
  {
    customId: { type: String, trim: true },
    make: { type: String, required: true, trim: true },
    model: { type: String, required: true, trim: true },
    type: { type: String, default: 'Sedan', trim: true },
    price: { type: Number, required: true },
    transmission: { type: String, default: 'Automatic' },
    fuel: { type: String, default: 'Petrol' },
    seats: { type: Number, default: 5 },
    emissions: { type: String, default: '124 g/km' },
    image: { type: String, default: '' },
    images: [{ type: String }],
    tags: [{ type: String }],
    year: { type: Number, default: 2020 },
    subtitle: { type: String, default: '' },
    isAvailable: { type: Boolean, default: true },
  },
  {
    timestamps: true,
    toJSON: {
      virtuals: true,
      transform: (doc, ret) => {
        ret.id = ret._id ? ret._id.toString() : ret.customId;
        delete ret.__v;
        return ret;
      },
    },
  }
);

carSchema.virtual('idVal').get(function () {
  return this._id ? this._id.toString() : this.customId;
});

const Car = mongoose.models.Car || mongoose.model('Car', carSchema);

export default Car;

