import mongoose, { Schema, Document, models } from 'mongoose';

export interface IBooking extends Document {
  trackingCode: string;
  serviceType: 'ride' | 'delivery';
  pickupLocation: string;
  dropoffLocation: string;
  rideDate: string;
  rideTime: string;
  vehicleType: string;
  passengers: string;
  phoneNumber: string;
  paymentMethod: string;
  specialRequests?: string;
  packageSize?: string;
  packageWeight?: string;
  packageType?: string;
  receiverName?: string;
  receiverPhone?: string;
  packageDescription?: string;
  status: 'pending' | 'accepted' | 'in_progress' | 'completed' | 'cancelled';
  driverId?: mongoose.Types.ObjectId;
  createdAt: Date;
  updatedAt: Date;
}

const BookingSchema: Schema = new Schema({
  trackingCode: {
    type: String,
    required: true,
    unique: true,
  },
  serviceType: {
    type: String,
    enum: ['ride', 'delivery'],
    required: true,
  },
  pickupLocation: {
    type: String,
    required: true,
  },
  dropoffLocation: {
    type: String,
    required: true,
  },
  rideDate: {
    type: String,
    required: true,
  },
  rideTime: {
    type: String,
    required: true,
  },
  vehicleType: {
    type: String,
    required: true,
  },
  passengers: {
    type: String,
    required: true,
  },
  phoneNumber: {
    type: String,
    required: true,
  },
  paymentMethod: {
    type: String,
    required: true,
  },
  specialRequests: String,
  packageSize: String,
  packageWeight: String,
  packageType: String,
  receiverName: String,
  receiverPhone: String,
  packageDescription: String,
  status: {
    type: String,
    enum: ['pending', 'accepted', 'in_progress', 'completed', 'cancelled'],
    default: 'pending',
  },
  driverId: {
    type: Schema.Types.ObjectId,
    ref: 'Driver',
  },
}, {
  timestamps: true,
});

export default models.Booking || mongoose.model('Booking', BookingSchema);
