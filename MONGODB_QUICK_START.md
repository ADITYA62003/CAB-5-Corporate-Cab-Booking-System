# MongoDB Quick Start Guide

## What's Been Set Up

Your CAB-5 Corporate Cab Booking System now has complete MongoDB integration! Here's what was added:

### 1. **Database Connection** (`lib/mongodb.ts`)
- Manages MongoDB connection pooling
- Ensures efficient database access

### 2. **Database Models** (`lib/db-models.ts`)
- **Users**: Customer/admin data with authentication
- **Drivers**: Driver information with vehicle details
- **Bookings**: Ride booking records
- **Packages**: Package delivery information
- **Payments**: Payment transaction records

### 3. **API Routes**
All data is now saved to MongoDB through these endpoints:
- `/api/users` - Manage users
- `/api/drivers` - Manage drivers
- `/api/bookings` - Manage bookings
- `/api/packages` - Manage packages
- `/api/payments` - Manage payments

### 4. **API Helper Functions** (`lib/api.ts`)
Pre-built functions to easily fetch and manipulate data from your components:
```typescript
import { 
  fetchUsers, 
  createBooking, 
  updateDriver, 
  deleteBooking 
} from '@/lib/api';
```

## Getting Started

### Step 1: Add MongoDB Connection String
1. Get your MongoDB URI from [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Go to v0 Settings → Vars
3. Add `MONGODB_URI` with your connection string
4. Save changes

### Step 2: Test the Connection
1. Start your application
2. Open the browser console (F12)
3. Create a new booking or driver
4. Check MongoDB Atlas → Collections to see if data appears
5. Refresh the page - data should persist!

### Step 3: Update Your Components

Example of using the API helpers in a component:

```typescript
'use client';

import { useState } from 'react';
import { createBooking, fetchBookings } from '@/lib/api';

export default function BookingForm() {
  const [bookings, setBookings] = useState([]);

  async function handleSubmit(e) {
    e.preventDefault();
    
    const newBooking = await createBooking({
      userId: 'user-id',
      driverId: 'driver-id',
      pickupLocation: 'Location A',
      dropoffLocation: 'Location B',
      pickupTime: new Date(),
      fare: 500
    });

    if (newBooking) {
      // Refresh bookings list
      const updated = await fetchBookings();
      setBookings(updated);
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      {/* Form fields */}
      <button type="submit">Book Now</button>
    </form>
  );
}
```

## API Methods Available

### Read Data
```typescript
// Get all records
const users = await fetchUsers();
const drivers = await fetchDrivers();
const bookings = await fetchBookings();
const packages = await fetchPackages();
const payments = await fetchPayments();
```

### Create Data
```typescript
const newUser = await createUser({ name, email, phone, address, role });
const newDriver = await createDriver({ name, email, phone, licenseNumber, vehicleType });
const newBooking = await createBooking({ userId, driverId, pickupLocation, dropoffLocation });
const newPayment = await createPayment({ bookingId, amount, paymentMethod });
```

### Update Data
```typescript
await updateUser('userId', { name: 'New Name' });
await updateDriver('driverId', { rating: 4.5 });
await updateBooking('bookingId', { status: 'completed' });
```

### Delete Data
```typescript
await deleteUser('userId');
await deleteDriver('driverId');
await deleteBooking('bookingId');
```

## File Structure

```
project/
├── lib/
│   ├── mongodb.ts          # Database connection
│   ├── db-models.ts        # Database operations
│   └── api.ts              # Helper functions
├── app/
│   └── api/
│       ├── users/          # User endpoints
│       ├── drivers/        # Driver endpoints
│       ├── bookings/       # Booking endpoints
│       ├── packages/       # Package endpoints
│       └── payments/       # Payment endpoints
├── .env.local              # Add MONGODB_URI here
├── MONGODB_SETUP.md        # Detailed setup guide
└── MONGODB_QUICK_START.md  # This file
```

## Troubleshooting

### Connection Issues
- **Error**: "MONGODB_URI is not set"
  - Solution: Check Settings → Vars to confirm MONGODB_URI is added
  - Restart the dev server after adding the variable

- **Error**: "Connection refused"
  - Solution: Verify your MongoDB URI is correct
  - If using MongoDB Atlas: Check that your IP is whitelisted in Network Access

### Data Not Saving
- Check browser console for API errors (F12)
- Verify the API endpoint is receiving requests
- Ensure MONGODB_URI environment variable is set
- Check MongoDB Atlas Collections tab to see if data is being created

### "E11000 duplicate key error"
- This means you're trying to create a duplicate entry (e.g., same email)
- Check existing data in MongoDB before creating new records

## Next Steps

1. **Connect Dashboards**: Update your admin/driver/customer dashboards to use real data
2. **Add Authentication**: Implement login with proper password hashing
3. **Add Validation**: Add form validation before sending to API
4. **Error Handling**: Add proper error messages to user forms
5. **Real-time Updates**: Consider SWR for automatic data syncing

## Support

For detailed MongoDB documentation, see `MONGODB_SETUP.md`
For more help, check the browser console (F12) for detailed error messages.
