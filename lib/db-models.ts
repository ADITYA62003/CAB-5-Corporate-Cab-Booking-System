import { connectToDatabase } from './mongodb';
import { ObjectId } from 'mongodb';

// User Types
export interface User {
  _id?: ObjectId;
  email: string;
  password: string;
  name: string;
  phone: string;
  address: string;
  role: 'customer' | 'driver' | 'admin';
  createdAt: Date;
  updatedAt: Date;
}

export interface Driver extends User {
  licenseNumber: string;
  vehicleType: string;
  vehicleNumber: string;
  rating: number;
  totalRides: number;
  isActive: boolean;
  bankAccount?: string;
  bankCode?: string;
}

// Booking Types
export interface Booking {
  _id?: ObjectId;
  customerId: ObjectId;
  driverId?: ObjectId;
  pickupLocation: {
    latitude: number;
    longitude: number;
    address: string;
  };
  dropoffLocation: {
    latitude: number;
    longitude: number;
    address: string;
  };
  bookingType: 'ride' | 'package';
  estimatedDistance: number;
  estimatedFare: number;
  actualFare?: number;
  status: 'pending' | 'accepted' | 'in_progress' | 'completed' | 'cancelled';
  bookingTime: Date;
  completionTime?: Date;
  paymentMethod: 'cash' | 'card' | 'wallet';
  paymentStatus: 'pending' | 'completed' | 'failed';
  rating?: number;
  feedback?: string;
  updatedAt: Date;
}

// Package Types
export interface Package {
  _id?: ObjectId;
  bookingId: ObjectId;
  senderName: string;
  senderPhone: string;
  recipientName: string;
  recipientPhone: string;
  recipientAddress: string;
  description: string;
  weight: number;
  dimensions?: {
    length: number;
    width: number;
    height: number;
  };
  trackingCode: string;
  status: 'pending' | 'in_transit' | 'delivered' | 'failed';
  createdAt: Date;
  updatedAt: Date;
}

// Payment Types
export interface Payment {
  _id?: ObjectId;
  bookingId: ObjectId;
  amount: number;
  paymentMethod: 'cash' | 'card' | 'wallet';
  transactionId?: string;
  status: 'pending' | 'completed' | 'failed';
  createdAt: Date;
  updatedAt: Date;
}

// Database Operations
export const dbOperations = {
  // Users
  async createUser(userData: Omit<User, '_id' | 'createdAt' | 'updatedAt'>) {
    const { db } = await connectToDatabase();
    const result = await db.collection('users').insertOne({
      ...userData,
      createdAt: new Date(),
      updatedAt: new Date(),
    });
    return result.insertedId;
  },

  async getUserByEmail(email: string) {
    const { db } = await connectToDatabase();
    return await db.collection('users').findOne({ email });
  },

  async getUserById(id: ObjectId | string) {
    const { db } = await connectToDatabase();
    const objId = typeof id === 'string' ? new ObjectId(id) : id;
    return await db.collection('users').findOne({ _id: objId });
  },

  async getallUsers() {
    const { db } = await connectToDatabase();
    return await db.collection('users').find({}).toArray();
  },

  async updateUser(id: ObjectId | string, updates: Partial<User>) {
    const { db } = await connectToDatabase();
    const objId = typeof id === 'string' ? new ObjectId(id) : id;
    return await db.collection('users').updateOne(
      { _id: objId },
      { $set: { ...updates, updatedAt: new Date() } }
    );
  },

  async deleteUser(id: ObjectId | string) {
    const { db } = await connectToDatabase();
    const objId = typeof id === 'string' ? new ObjectId(id) : id;
    return await db.collection('users').deleteOne({ _id: objId });
  },

  // Drivers
  async createDriver(driverData: Omit<Driver, '_id' | 'createdAt' | 'updatedAt'>) {
    const { db } = await connectToDatabase();
    const result = await db.collection('drivers').insertOne({
      ...driverData,
      rating: 4.5,
      totalRides: 0,
      isActive: true,
      createdAt: new Date(),
      updatedAt: new Date(),
    });
    return result.insertedId;
  },

  async getDriverById(id: ObjectId | string) {
    const { db } = await connectToDatabase();
    const objId = typeof id === 'string' ? new ObjectId(id) : id;
    return await db.collection('drivers').findOne({ _id: objId });
  },

  async getActiveDrivers() {
    const { db } = await connectToDatabase();
    return await db.collection('drivers').find({ isActive: true }).toArray();
  },

  async getAllDrivers() {
    const { db } = await connectToDatabase();
    return await db.collection('drivers').find({}).toArray();
  },

  async updateDriver(id: ObjectId | string, updates: Partial<Driver>) {
    const { db } = await connectToDatabase();
    const objId = typeof id === 'string' ? new ObjectId(id) : id;
    return await db.collection('drivers').updateOne(
      { _id: objId },
      { $set: { ...updates, updatedAt: new Date() } }
    );
  },

  // Bookings
  async createBooking(bookingData: Omit<Booking, '_id' | 'updatedAt'>) {
    const { db } = await connectToDatabase();
    const result = await db.collection('bookings').insertOne({
      ...bookingData,
      updatedAt: new Date(),
    });
    return result.insertedId;
  },

  async getBookingById(id: ObjectId | string) {
    const { db } = await connectToDatabase();
    const objId = typeof id === 'string' ? new ObjectId(id) : id;
    return await db.collection('bookings').findOne({ _id: objId });
  },

  async getBookingsByCustomer(customerId: ObjectId | string) {
    const { db } = await connectToDatabase();
    const objId = typeof customerId === 'string' ? new ObjectId(customerId) : customerId;
    return await db.collection('bookings').find({ customerId: objId }).toArray();
  },

  async getBookingsByDriver(driverId: ObjectId | string) {
    const { db } = await connectToDatabase();
    const objId = typeof driverId === 'string' ? new ObjectId(driverId) : driverId;
    return await db.collection('bookings').find({ driverId: objId }).toArray();
  },

  async getAllBookings() {
    const { db } = await connectToDatabase();
    return await db.collection('bookings').find({}).toArray();
  },

  async updateBooking(id: ObjectId | string, updates: Partial<Booking>) {
    const { db } = await connectToDatabase();
    const objId = typeof id === 'string' ? new ObjectId(id) : id;
    return await db.collection('bookings').updateOne(
      { _id: objId },
      { $set: { ...updates, updatedAt: new Date() } }
    );
  },

  // Packages
  async createPackage(packageData: Omit<Package, '_id' | 'createdAt' | 'updatedAt'>) {
    const { db } = await connectToDatabase();
    const result = await db.collection('packages').insertOne({
      ...packageData,
      createdAt: new Date(),
      updatedAt: new Date(),
    });
    return result.insertedId;
  },

  async getPackageById(id: ObjectId | string) {
    const { db } = await connectToDatabase();
    const objId = typeof id === 'string' ? new ObjectId(id) : id;
    return await db.collection('packages').findOne({ _id: objId });
  },

  async getPackageByTrackingCode(trackingCode: string) {
    const { db } = await connectToDatabase();
    return await db.collection('packages').findOne({ trackingCode });
  },

  async getAllPackages() {
    const { db } = await connectToDatabase();
    return await db.collection('packages').find({}).toArray();
  },

  async updatePackage(id: ObjectId | string, updates: Partial<Package>) {
    const { db } = await connectToDatabase();
    const objId = typeof id === 'string' ? new ObjectId(id) : id;
    return await db.collection('packages').updateOne(
      { _id: objId },
      { $set: { ...updates, updatedAt: new Date() } }
    );
  },

  // Payments
  async createPayment(paymentData: Omit<Payment, '_id' | 'createdAt' | 'updatedAt'>) {
    const { db } = await connectToDatabase();
    const result = await db.collection('payments').insertOne({
      ...paymentData,
      createdAt: new Date(),
      updatedAt: new Date(),
    });
    return result.insertedId;
  },

  async getPaymentById(id: ObjectId | string) {
    const { db } = await connectToDatabase();
    const objId = typeof id === 'string' ? new ObjectId(id) : id;
    return await db.collection('payments').findOne({ _id: objId });
  },

  async getAllPayments() {
    const { db } = await connectToDatabase();
    return await db.collection('payments').find({}).toArray();
  },

  async updatePayment(id: ObjectId | string, updates: Partial<Payment>) {
    const { db } = await connectToDatabase();
    const objId = typeof id === 'string' ? new ObjectId(id) : id;
    return await db.collection('payments').updateOne(
      { _id: objId },
      { $set: { ...updates, updatedAt: new Date() } }
    );
  },
};
