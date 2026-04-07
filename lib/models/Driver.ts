import mongoose, { Schema, Document, models } from 'mongoose';

export interface IDriver extends Document {
  name: string;
  email: string;
  phone: string;
  vehicleType: string;
  licenseNumber: string;
  status: 'available' | 'busy' | 'offline';
  currentLocation?: {
    lat: number;
    lng: number;
  };
  rating: number;
  totalTrips: number;
  createdAt: Date;
  updatedAt: Date;
}

const DriverSchema: Schema = new Schema({
  name: {
    type: String,
    required: true,
  },
  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true,
  },
  phone: {
    type: String,
    required: true,
  },
  vehicleType: {
    type: String,
    required: true,
  },
  licenseNumber: {
    type: String,
    required: true,
    unique: true,
  },
  status: {
    type: String,
    enum: ['available', 'busy', 'offline'],
    default: 'offline',
  },
  currentLocation: {
    lat: Number,
    lng: Number,
  },
  rating: {
    type: Number,
    default: 0,
    min: 0,
    max: 5,
  },
  totalTrips: {
    type: Number,
    default: 0,
  },
}, {
  timestamps: true,
});

export default models.Driver || mongoose.model('Driver', DriverSchema);
