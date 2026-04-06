# MongoDB Setup Guide for CAB-5 Corporate Cab Booking System

## Overview
This guide explains how to set up MongoDB for the CAB-5 application to store all user, driver, booking, package, and payment data.

## Prerequisites
- MongoDB Atlas account (https://www.mongodb.com/cloud/atlas) or local MongoDB installation
- Node.js and npm installed

## Step 1: Get Your MongoDB Connection String

### Option A: Using MongoDB Atlas (Recommended)
1. Go to https://www.mongodb.com/cloud/atlas
2. Create a free account or sign in
3. Create a new project
4. Create a cluster (free tier available)
5. Click "Connect" and select "Drivers"
6. Choose "Node.js" driver
7. Copy the connection string
8. Replace `<username>` and `<password>` with your database user credentials
9. Replace `myFirstDatabase` with your desired database name

Example: `mongodb+srv://admin:password123@cluster0.mongodb.net/cab-booking?retryWrites=true&w=majority`

### Option B: Using Local MongoDB
1. Install MongoDB locally (https://docs.mongodb.com/manual/installation/)
2. Start MongoDB service
3. Use connection string: `mongodb://localhost:27017/cab-booking`

## Step 2: Add Environment Variable

1. In v0, go to **Settings** (top right)
2. Click **Vars**
3. Add a new environment variable:
   - **Key**: `MONGODB_URI`
   - **Value**: Your MongoDB connection string from Step 1
4. Save changes

## Step 3: Data Models

The system automatically creates the following MongoDB collections:

### Users
```
{
  _id: ObjectId,
  name: String,
  email: String,
  phone: String,
  address: String,
  profileImage: String,
  createdAt: Date,
  updatedAt: Date
}
```

### Drivers
```
{
  _id: ObjectId,
  name: String,
  email: String,
  phone: String,
  licenseNumber: String,
  vehicle: {
    type: String,
    plateNumber: String,
    capacity: Number,
    color: String
  },
  rating: Number,
  status: String (active/inactive),
  createdAt: Date,
  updatedAt: Date
}
```

### Bookings
```
{
  _id: ObjectId,
  userId: ObjectId,
  driverId: ObjectId,
  pickupLocation: String,
  dropoffLocation: String,
  pickupTime: Date,
  dropoffTime: Date,
  status: String (pending/confirmed/completed/cancelled),
  fare: Number,
  createdAt: Date,
  updatedAt: Date
}
```

### Packages
```
{
  _id: ObjectId,
  name: String,
  description: String,
  price: Number,
  duration: String,
  features: [String],
  createdAt: Date,
  updatedAt: Date
}
```

### Payments
```
{
  _id: ObjectId,
  bookingId: ObjectId,
  userId: ObjectId,
  amount: Number,
  status: String (pending/completed/failed),
  paymentMethod: String,
  transactionId: String,
  createdAt: Date,
  updatedAt: Date
}
```

## Step 4: Using the API

### In Your Components

```typescript
import { fetchUsers, createBooking, updateDriver } from '@/lib/api';

// Fetch data
const users = await fetchUsers();
const drivers = await fetchDrivers();
const bookings = await fetchBookings();

// Create data
const newBooking = await createBooking({
  userId: 'user-id',
  driverId: 'driver-id',
  pickupLocation: 'Location A',
  dropoffLocation: 'Location B',
  pickupTime: new Date(),
  fare: 500
});

// Update data
const updated = await updateDriver('driver-id', {
  rating: 4.5,
  status: 'active'
});

// Delete data
await deleteBooking('booking-id');
```

## API Endpoints

### Users
- `GET /api/users` - Get all users
- `POST /api/users` - Create a user
- `PUT /api/users?id=userId` - Update a user
- `DELETE /api/users?id=userId` - Delete a user

### Drivers
- `GET /api/drivers` - Get all drivers
- `POST /api/drivers` - Create a driver
- `PUT /api/drivers?id=driverId` - Update a driver
- `DELETE /api/drivers?id=driverId` - Delete a driver

### Bookings
- `GET /api/bookings` - Get all bookings
- `POST /api/bookings` - Create a booking
- `PUT /api/bookings?id=bookingId` - Update a booking
- `DELETE /api/bookings?id=bookingId` - Delete a booking

### Packages
- `GET /api/packages` - Get all packages
- `POST /api/packages` - Create a package

### Payments
- `GET /api/payments` - Get all payments
- `POST /api/payments` - Create a payment

## Testing the Connection

1. Open your application in preview
2. Go to the admin/dashboard
3. Try creating a new booking or driver
4. Check MongoDB Atlas or local MongoDB to see if data is saved
5. Refresh the page to confirm data persists from the database

## Troubleshooting

### "MONGODB_URI is not set"
- Verify the environment variable is added in Settings > Vars
- Restart the development server

### "Connection refused"
- Check if your MongoDB connection string is correct
- If using MongoDB Atlas, ensure your IP is whitelisted in Atlas > Network Access
- Verify the database user credentials

### Data not saving
- Check browser console for API errors
- Check server logs for database connection issues
- Ensure the MONGODB_URI environment variable is properly set

## Next Steps
- Update your dashboard components to fetch data from MongoDB
- Set up authentication for secure user access
- Add validation for form inputs
- Implement error handling in API routes
